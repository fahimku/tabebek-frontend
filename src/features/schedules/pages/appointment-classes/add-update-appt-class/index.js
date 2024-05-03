import { Box, Grid } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiTextField from 'src/components/form/MuiTextField';
import GoBack from 'src/components/ui/GoBack';
import { HeadTitle, TitleWrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { AddApptClass, GetClassDocs, GetClassSpeciality, UpdateApptClass, ViewApptClass } from '../config/ApptClassApi';
import {
  handleClassApptFormData,
  handleClassApptTime,
  handleClassAvailabilityTable,
  handleClassDays,
  handleClsServicesApiCallingObj,
  handleSubSpList,
  resetServicesFlow,
} from '../config/ApptClassSlice';
import {
  getDateFormate,
  getDiscountAmount,
  getGrossAmount,
  getToday,
  toHoursAndMinutes,
  toSeconds,
} from 'src/constants/helper';
import AssignedPatients from './assigned-patients/AssignedPatients';
import AssignedGlobalServices from './assigned-global-services/AssignedGlobalServices';
import { removeDuplicates } from 'src/utils/removeDuplicateValue';
import { toast } from 'react-toastify';
import ApptClassAvailability from './appt-class-availability';
import { CheckAvailability } from '../../bulk-appointments/config/BulkAppointmentApi';
import ShowInfoIcon from 'src/components/ui/ShowInfoIcon';
import { fTime24 } from 'src/utils/formatTime';

const moment = require('moment');

const handleETimeList = (arr, sTime, breakList) => {
  var newArr = [];
  var isBreak = breakList?.find((i) => toSeconds(i?.start_time) >= toSeconds(sTime?.time));
  arr?.map((item) => {
    if (
      toSeconds(item?.time) >= toSeconds(isBreak?.start_time) ||
      toSeconds(`${item?.time}`) <= toSeconds(`${sTime?.time}`)
    ) {
      newArr.push({
        ...item,
        status: true,
      });
    } else {
      newArr.push({
        ...item,
        status: false,
      });
    }
  });
  return newArr;
};

export const getDaysArray = (start, end, selectedDays) => {
  for (
    var arr = [], dt = new Date(start);
    new Date(dt.toDateString()) <= new Date(new Date(end).toDateString());
    dt.setDate(dt.getDate() + 1)
  ) {
    let date = new Date(dt);
    let day = date.toLocaleString('en-us', { weekday: 'long' });

    let isTrue = selectedDays?.includes(day);
    if (isTrue) arr.push(day);
  }
  return arr;
};

export const handleServiceArr = (arr, aptLen) => {
  var sArr = [];
  var grandQty = 0;
  var grandTotal = 0;
  arr?.map((i) => {
    var serviceObj = { ...i };
    var iPrice = parseFloat(i?.price);
    var iQty = parseFloat(aptLen);
    var iDisc = parseFloat(i?.discount || 0);
    var iTax = parseFloat(i?.tax_information?.precentage) || 0;

    var sGrossAmt = getGrossAmount(iQty, iPrice);
    var sDiscAmt = getDiscountAmount(iDisc, iQty, iPrice);
    var sNetBeforeVat = sGrossAmt - sDiscAmt;
    var sVatAmt = (sNetBeforeVat / 100) * iTax;
    var sVatExmpt = i?.vat_exemption > 0 ? sVatAmt : 0 || 0;
    var sNetAmt = sNetBeforeVat + sVatAmt - sVatExmpt;

    var serviceObj = {
      id: i?.id,
      code: i?.code,
      nphies_code: i?.nphies_code,
      other_code: i?.other_code || '',
      service_type: i?.service_type,
      english_description: i?.english_description,
      arabic_description: i?.arabic_description,
      classification: i?.classification_information?.name || i?.classification_info?.name,
      sub_classification: i?.sub_classification_information?.name,
      price: i?.price,
      gross_amount: sGrossAmt,
      discount: i?.discount,
      discount_amount: sDiscAmt,
      before_vat: sNetBeforeVat,
      vat: sVatAmt,
      vat_exemption: sVatExmpt,
      net_amount: sNetAmt,
      service_duration: i?.service_duration || '',
      tax: iTax || '',
      no_of_session: i?.no_of_session || '',
      quantity: aptLen,
      type: 'Service',
      approval: 'No',
      allow_bulk: false,
    };
    grandQty += aptLen;
    grandTotal += sNetAmt;
    sArr.push(serviceObj);
  });
  var mainOrderTypeList = sArr?.map((sI) => sI?.service_type);
  const getUniqueOrderArr = [...new Set(mainOrderTypeList)];
  const billingObj = {
    grand_total: grandTotal,
    quantity: grandQty,
    service_type: getUniqueOrderArr?.toString(),
    bill_services: sArr,
  };

  return billingObj;
};

const AddUpdateApptClass = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fetchRef = useRef(false);
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const {
    handleSubmit,
    control,
    setValue,
    watch,
    reset,
    setError,
    getValues,
    clearErrors,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: '',
      other_name: '',
      start_date: getToday(),
      end_date: getToday(),
      start_time: '',
      end_time: '',
      patient_limit: 0,
      session_count: 0,
      speciality_id: '',
      sub_speciality_id: '',
      staff_id: '',
      duration: '15',
    },
  });
  const { userData } = useSelector((state) => state.AuthSlice);
  const {
    BUTimingList,
    apptClassSpList,
    apptClassSubSpList,
    apptClassDoctorList,
    assignPatientJson,
    globalServiceList,
    weekArr,
    availabilityClassList,
  } = useSelector((state) => state.ApptClassSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const logedBuID = logedinBusinessunitList[0]?.id;

  const [endTimeList, setEndTimeList] = useState([]);

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    if (id) {
      dispatch(ViewApptClass(id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            const dataObj = data?.data;
            const [sHour, sMinute] = dataObj?.start_time.split(':');
            const [eHour, eMinute] = dataObj?.end_time.split(':');
            setValue('name', dataObj?.name);
            setValue('other_name', dataObj?.other_name);
            setValue('start_date', dataObj?.start_date);
            setValue('end_date', dataObj?.end_date);

            setValue('patient_limit', dataObj?.patient_count);

            setValue('session_count', dataObj?.session_count);
            setValue('speciality_id', {
              id: dataObj?.speciality_information?.id,
              speciality_name: dataObj?.speciality_information?.name,
            });
            setValue('sub_speciality_id', dataObj?.sub_speciality_information);
            // setValue('staff_id', dataObj?.staff_information);

            setValue('start_time', {
              time: `${sHour}:${sMinute}`,
              status: false,
            });
            setValue('end_time', `${eHour}:${eMinute}`);
            // setValue('end_time', {
            //   time: `${eHour}:${eMinute}`,
            //   status: false,
            // });

            dispatch(
              handleClassDays({
                check: 'list',
                newArr: dataObj?.days_values,
              })
            );

            dispatch(
              handleClassAvailabilityTable({
                check: 'fillViewData',
                newValue: dataObj?.recurring_appointment,
              })
            );

            dispatch(
              GetClassSpeciality({
                user_id: userData?.id,
                business_unit_id: userData?.default_login_business_unit_id,
              })
            )
              .unwrap()
              .then(({ data }) => {
                const subSp = data?.data.find((val) => val.id === dataObj?.speciality_information?.id);
                dispatch(handleSubSpList(subSp?.sub_specialities));

                dispatch(
                  GetClassDocs({
                    sub_speciality_id: dataObj?.sub_speciality_information?.id,
                    appointment_date: dataObj?.start_date || '',
                  })
                )
                  .unwrap()
                  .then(({ data: { data } }) => {
                    const docData = data?.find((val) => val.id === dataObj?.staff_id);
                    setValue('staff_id', docData);

                    dispatch(
                      handleClassApptTime({
                        check: 'docTime',
                        doctor: docData,
                      })
                    );
                  });
              });
          }
        });
    }
  }, []);

  useEffect(() => {
    dispatch(
      handleClsServicesApiCallingObj({
        specialty_id: watch('speciality_id')?.id || '',
        sub_speciality_id: watch('sub_speciality_id')?.id || '',
        practitioner_id: watch('staff_id')?.id || '',
      })
    );
  }, [watch('speciality_id'), watch('sub_speciality_id'), watch('staff_id')]);

  // useEffect(() => {
  //   setValue('patient_limit', assignPatientJson?.length);
  // }, [assignPatientJson?.length]);

  useEffect(() => {
    dispatch(resetServicesFlow());
  }, []);

  useEffect(() => {
    // const newArr = handleETimeList(BUTimingList, watch('start_time'), watch('staff_id')?.break_time);
    // setEndTimeList(newArr);
    if (watch('start_time') && globalServiceList?.length > 0) {
      var sDurSum = globalServiceList?.reduce((a, c) => a + toSeconds(c?.service_duration) / 60, 0);
      setValue('end_time', toHoursAndMinutes(toSeconds(watch('start_time')?.time) + sDurSum * 60));
    }
  }, [globalServiceList]);

  const handleStartTimeOpen = () => {
    if (!watch('end_date')) {
      setError('end_date', true);
      setValue('start_time', null);
    }
    if (!watch('staff_id')) {
      setError('staff_id', true);
      setValue('start_time', null);
    } else {
      dispatch(
        handleClassApptTime({
          check: 'docTime',
          doctor: watch('staff_id'),
        })
      );
    }
  };

  const handleDuration = (newValue) => {
    var startTime = moment(watch('start_time')?.time, 'h:mm A');
    var endTime = startTime.clone().add(newValue, 'minutes');
    var endTimeStr = fTime24(endTime);
    setValue('end_time', endTimeStr);
  };

  const handleStartDate = (newValue) => {
    dispatch(handleClassAvailabilityTable({ check: 'empty' }));
    setValue('staff_id', null);
    const body = {
      sub_speciality_id: watch('sub_speciality_id')?.id,
      appointment_date: moment(newValue).format('DD-MM-YYYY'),
      // practitioner_id: newValue?.id,
    };
    if (newValue) {
      dispatch(GetClassDocs(body));
    }
  };

  const handleSTChange = (newValue) => {
    dispatch(handleClassAvailabilityTable({ check: 'empty' }));
    if (!watch('staff_id')) {
      setError('staff_id', true);
      setValue('start_time', null);
    } else {
      clearErrors('start_time');
      setValue('start_time', newValue);
      var startTime = moment(newValue?.time, 'h:mm A');
      var endTime = startTime.clone().add(watch('duration'), 'minutes');
      var endTimeStr = fTime24(endTime);
      setValue('end_time', endTimeStr);
      // if (globalServiceList?.length > 0) {
      //   var sDurSum = globalServiceList?.reduce((a, c) => a + toSeconds(c?.service_duration) / 60, 0);
      //   setValue('end_time', toHoursAndMinutes(toSeconds(newValue?.time) + sDurSum * 60));
      // }
    }
  };

  const handleSpOpen = () => {
    const body = {
      user_id: userData?.id,
      business_unit_id: userData?.default_login_business_unit_id,
    };
    dispatch(GetClassSpeciality(body));
  };

  const handleSpChange = (newValue) => {
    dispatch(handleClassAvailabilityTable({ check: 'empty' }));
    dispatch(
      handleClassApptFormData({
        docId: watch('staff_id')?.id,
        classificationId: newValue?.classification?.id,
      })
    );
    handleSubSpChange(newValue?.sub_specialities[0]);
    setValue('sub_speciality_id', newValue?.sub_specialities[0]);
    // setValue('staff_id', '');
    dispatch(handleSubSpList(newValue?.sub_specialities));
  };

  const handleSubSpChange = (newValue) => {
    dispatch(handleClassAvailabilityTable({ check: 'empty' }));
    setValue('staff_id', null);
    const body = {
      sub_speciality_id: newValue?.id,
      appointment_date: watch('start_date') ? watch('start_date') : '',
      // practitioner_id: newValue?.id,
    };
    if (newValue) {
      dispatch(GetClassDocs(body));
    }
  };

  const handleStaffChange = (newValue) => {
    dispatch(handleClassAvailabilityTable({ check: 'empty' }));
    clearErrors('staff_id');
    dispatch(
      handleClassApptFormData({
        docId: newValue?.id,
        classificationId: watch('speciality_id')?.classification?.id,
      })
    );
    setValue('start_time', '');
    setValue('end_time', '');
  };

  const handleEndDate = (newValue) => {
    dispatch(handleClassAvailabilityTable({ check: 'empty' }));
    clearErrors('end_date');
  };

  const handleCheckAvailability = (data) => {
    // if (globalServiceList?.length <= 0) toast.warn('Please select atleast one service');
    // else {
    // }

    var arr = [];
    weekArr?.map((item) => {
      if (item?.status) arr.push(item?.day);
    });
    var sDurSum = globalServiceList?.reduce((a, c) => a + toSeconds(c?.service_duration) / 60, 0);
    var dayArr = getDaysArray(data?.start_date, data?.end_date, arr);
    setValue('session_count', dayArr?.length);
    if (arr?.length <= 0) return toast.warn('Please select days.');
    const body = {
      business_unit_id: logedBuID,
      session_per_day: 1,
      session_interval: 'Day',
      daysValues: arr,
      start_date: getDateFormate(new Date(data?.start_date)),
      end_date: getDateFormate(new Date(data?.end_date)),
      quantity: dayArr?.length, // all week days sum like sun 2 then mon 2 ... 2+2 = 4
      no_of_session: 1,
      duration: watch('duration'), // calc. from service dur. plus
      start_time: data?.start_time?.time,
      staff_id: data?.staff_id?.id,
      sub_specialty_id: data?.sub_speciality_id?.id,
    };
    // console.log(body);
    dispatch(CheckAvailability(body))
      .unwrap()
      .then((response) => {
        dispatch(
          handleClassAvailabilityTable({
            check: 'newList',
            newValue: response?.data?.data,
            startTime: data?.start_time?.time,
            endTime: data?.end_time?.time,
            duration: sDurSum,
            doctor: data?.staff_id,
          })
        );
      });
  };

  const handleAddAppClass = () => {
    var patientArr = [];
    var recuringArr = [];
    var daysArr = [];
    let isValidAllUsers = true;
    // var sDurSum = globalServiceList?.reduce((a, c) => a + toSeconds(c?.service_duration) / 60, 0);
    // if (assignPatientJson?.length > Number(watch('patient_limit')))
    //   return toast.warn('Assigned Patients should be less then patient limit.');
    if (availabilityClassList?.length <= 0) return toast.warn('Appointments Should not be empty.');

    // assignPatientJson?.forEach((item) => {
    //   if (item?.patientData?.id) {
    //     patientArr.push({
    //       id: item?.patientData?.id,
    //       type: 'New',
    //     });
    //   } else {
    //     isValidAllUsers = false;
    //   }
    // });
    // if (!isValidAllUsers) return toast.warn('Each user details should be full filled.');
    // var sTime = toSeconds(watch('start_time')?.time);
    // var eTime = toSeconds(watch('end_time'));
    // var diffTime = (eTime - sTime) / 60;
    // console.log({ sDurSum, diffTime, sTime, eTime, sdfsd: watch('end_time') });
    // if (sDurSum !== diffTime)
    //   return alert(
    //     `Your service duration is: ${sDurSum} and Time diff. is: ${diffTime}. Please adjust your time like. ${sDurSum} = ${diffTime}`
    //   );

    availabilityClassList?.map((recItem) => {
      recuringArr.push({
        id: recItem?.id || '',
        date: recItem?.date,
        start_time: recItem?.start_time?.start_time,
        duration: recItem?.duration,
        end_time: recItem?.end_time,
        practitioner_id: recItem?.selectedDoc?.id,
        status: recItem?.status,
      });
    });

    weekArr?.map((item) => {
      if (item?.status) daysArr.push(item?.day);
    });

    const body = {
      id,
      obj: {
        name: watch('name'),
        other_name: watch('other_name'),
        session_interval: 'Day',
        days_values: daysArr?.toString(),
        patient_count: parseFloat(watch('patient_limit')),
        session_count: availabilityClassList?.length,
        start_date: moment(watch('start_date')).format('DD-MM-YYYY'),
        end_date: moment(watch('end_date')).format('DD-MM-YYYY'),
        start_time: watch('start_time')?.time,
        end_time: watch('end_time'),
        staff_id: watch('staff_id')?.id || '',
        speciality_id: watch('speciality_id')?.id || '',
        sub_speciality_id: watch('sub_speciality_id')?.id || '',
        patients: patientArr,
        billing: [],
        // billing: handleServiceArr(globalServiceList, availabilityClassList?.length),
        recurring_appointment: recuringArr,
      },
    };

    if (id) {
      dispatch(UpdateApptClass(body))
        ?.unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(resetServicesFlow());
            navigate('/appointment-classes');
          }
        });
    } else {
      dispatch(AddApptClass(body?.obj))
        ?.unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(resetServicesFlow());
            navigate('/appointment-classes');
          }
        });
    }
  };

  // const isStartTimeDisabled = (value) => {
  //   setValue('end_time', '');
  //   if (watch('end_time')) {
  //     return value?.status || toSeconds(`${value?.time}`) >= toSeconds(`${watch('end_time')?.time}`);
  //   } else {
  //     return false;
  //   }
  // };

  const isEndTimeDisabled = (value) => {
    // const breakList = watch('staff_id')?.break_time;
    // console.log(watch('staff_id'));
    // breakList?.find(i=> )
    // if (watch('start_time')) {
    //   return toSeconds(`${value?.time}`) <= toSeconds(`${watch('start_time')?.time}`);
    // } else {
    //   return false;
    // }
  };

  return (
    <>
      <Box sx={boxWrapper}>
        <Grid
          container
          spacing={2}
          component="form"
          noValidate
          onSubmit={handleSubmit((data) => handleCheckAvailability(data))}
        >
          <Grid item xs={12}>
            <TitleWrapper>
              <HeadTitle>
                <GoBack to="/appointment-classes" />
                {viewOnly ? t('View Class') : id ? t('Update Class') : t('Add Class')}
              </HeadTitle>
            </TitleWrapper>
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
            <MuiTextField
              name="name"
              label={t('Name')}
              disabled={viewOnly}
              // changehandler={() => dispatch(handleClassAvailabilityTable({ check: 'empty' }))}
              isRequired={true}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
            <MuiTextField
              name="other_name"
              label={t('other_name')}
              disabled={viewOnly}
              // changehandler={() => dispatch(handleClassAvailabilityTable({ check: 'empty' }))}
              isRequired={false}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
            <MuiTextField
              name="patient_limit"
              label={t('Patient Limit')}
              disabled={viewOnly}
              // inputValue={watch('patient_limit')}
              // changehandler={(newValue) => {
              //   setValue('patient_limit', newValue);
              //   dispatch(handleClassAvailabilityTable({ check: 'empty' }));
              // }}
              type="number"
              isRequired={true}
              control={control}
              rules={{
                required: true,
              }}
            >
              <ShowInfoIcon title="Number of patients to add" />
            </MuiTextField>
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
            <MuiTextField
              name="session_count"
              label={t('Session Count')}
              disabled={true}
              type="number"
              // isRequired={true}
              control={control}
              rules={{
                required: false,
              }}
            >
              <ShowInfoIcon title="Number of appointments" />
            </MuiTextField>
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
            <MuiAutoComplete
              name="speciality_id"
              label={t('Speciality')}
              isRequired={true}
              disabled={viewOnly}
              list={apptClassSpList}
              isOptionEqualToValue={(option, value) => option.id === value.id}
              getOptionLabel={(option) => option?.speciality_name || ''}
              changehandler={(newValue) => handleSpChange(newValue)}
              onOpen={() => handleSpOpen()}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
            <MuiAutoComplete
              name="sub_speciality_id"
              label={t('Sub Speciality')}
              isRequired={true}
              list={apptClassSubSpList || []}
              disabled={!watch('speciality_id') || viewOnly}
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              getOptionLabel={(option) => option?.name || ''}
              changehandler={(newValue) => handleSubSpChange(newValue)}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
            <MuiAutoComplete
              name="staff_id"
              label={t('Practitioner')}
              isRequired={true}
              list={apptClassDoctorList || []}
              disabled={!watch('sub_speciality_id') || viewOnly}
              isOptionEqualToValue={(option, value) => option.id === value.id}
              getOptionLabel={(option) => option?.name || ''}
              changehandler={(newValue) => handleStaffChange(newValue)}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
            <MuiDatePicker
              name="start_date"
              label={t('Start Date')}
              // maxDate={watch('end_date')}
              readOnly={viewOnly}
              handleChange={(newValue) => handleStartDate(newValue)}
              inputFormat="dd-MM-yyyy"
              isRequired={true}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
            <MuiDatePicker
              name="end_date"
              label={t('End Date')}
              // minDate={watch('start_date')}
              readOnly={viewOnly}
              handleChange={(newValue) => handleEndDate(newValue)}
              inputFormat="dd-MM-yyyy"
              isRequired={true}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
            <MuiAutoComplete
              name="start_time"
              label={t('Start Time')}
              disableClearable={true}
              isRequired={true}
              disabled={viewOnly}
              list={BUTimingList}
              isOptionEqualToValue={(option, value) => option?.time === value?.time}
              getOptionDisabled={(value) => value?.status}
              getOptionLabel={(option) => option?.time || ''}
              changehandler={(newValue) => handleSTChange(newValue)}
              onOpen={() => handleStartTimeOpen()}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
            <MuiAutoComplete
              name="duration"
              label={t('duration')}
              isRequired={true}
              disableClearable={true}
              list={[15, 30, 45, 60, 75, 90]}
              isOptionEqualToValue={(option, value) => option === value}
              getOptionLabel={(option) => option || ''}
              changehandler={(newValue) => handleDuration(newValue)}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid
            item
            xs={12}
            md={4}
            lg={3}
            sx={{
              '.MuiOutlinedInput-root': {
                backgroundColor: (t) => t.palette.gray.light,
              },
            }}
          >
            <MuiTextField
              name="end_time"
              label={t('End Time')}
              readOnly={true}
              control={control}
              rules={{
                required: true,
              }}
            >
              <ShowInfoIcon title="According to service duration." />
            </MuiTextField>
            {/* <MuiAutoComplete
              name="end_time"
              label={t('End Time')}
              isRequired={true}
              disableClearable={true}
              disabled={viewOnly || !watch('start_time')}
              getOptionDisabled={(value) => value?.status}
              list={endTimeList}
              isOptionEqualToValue={(option, value) => option?.time === value?.time}
              getOptionLabel={(option) => option?.time || ''}
              changehandler={() => dispatch(handleClassAvailabilityTable({ check: 'empty' }))}
              onOpen={() => handleStartTimeOpen()}
              control={control}
              rules={{
                required: true,
              }}
            /> */}
          </Grid>
          {/* <Grid item xs={12}>
            <AssignedPatients
              formData={watch('speciality_id')}
              addPatientCount={parseFloat(watch('patient_limit'))}
              viewOnly={viewOnly}
            />
          </Grid>
          <Grid item xs={12}>
            <AssignedGlobalServices viewOnly={viewOnly} />
          </Grid> */}
          <Grid item xs={12}>
            <ApptClassAvailability watch={watch} control={control} viewOnly={viewOnly} />
          </Grid>
          {!viewOnly && (
            <Grid item xs={12} textAlign="right">
              <MuiSubmitBtn variant="outlined" type="button" text="Cancel" />
              <MuiSubmitBtn variant="contained" type="button" text="Save" onClick={() => handleAddAppClass()} />
            </Grid>
          )}
        </Grid>
      </Box>
    </>
  );
};

export default AddUpdateApptClass;
