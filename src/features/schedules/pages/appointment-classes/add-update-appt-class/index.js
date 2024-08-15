import { Box, Grid } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiTextField from 'src/components/form/MuiTextField';
import GoBack from 'src/components/ui/GoBack';
import { HeadTitle, TitleWrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import {
  AddApptClass,
  GetClassDocs,
  GetClassPractitioners,
  GetClassRecurring,
  GetClassSpeciality,
  GetClassStaffSp,
  UpdateApptClass,
  ViewApptClass,
} from '../config/ApptClassApi';
import {
  handleClassApptTime,
  handleClassAvailabilityTable,
  handleClassDays,
  handleSubSpList,
  resetServicesFlow,
} from '../config/ApptClassSlice';
import { getDateFormate, getDiscountAmount, getGrossAmount, getToday, toSeconds } from 'src/constants/helper';
import { toast } from 'react-toastify';
import ApptClassAvailability from './appt-class-availability';
import ShowInfoIcon from 'src/components/ui/ShowInfoIcon';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import CustomTimePicker from 'src/components/ui/CustomTimePicker';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import { fTime24, fTimeString } from 'src/utils/formatTime';
import moment from 'moment';
import { GetApptServiceType, GetApptStatus } from 'src/features/schedules/add-update-appt/config/AddUpdateApptApi';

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
  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      name: '',
      other_name: '',
      start_date: getToday(),
      end_date: getToday(),
      start_time: '00:00 AM',
      duration: '15',
      end_time: '00:15 AM',
      patient_limit: 1,
      speciality_id: '',
      staff_id: '',
      service_type: '',
      class_color: '#fcc1cc',
      repeat_class: false,
    },
  });
  const { userData } = useSelector((state) => state.AuthSlice);
  const { assignPatientJson, globalServiceList, weekArr, availabilityClassList, classPractitionerList, classSPList } =
    useSelector((state) => state.ApptClassSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const logedBuID = logedinBusinessunitList[0]?.id;

  const [sTypelist, setSTypeList] = useState([]);

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    dispatch(GetApptStatus('Class Appointment'));
    if (id) {
      dispatch(ViewApptClass(id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            const dataObj = data?.data;
            setValue('name', dataObj?.name);
            setValue('other_name', dataObj?.other_name);
            setValue('start_date', dataObj?.start_date);
            setValue('end_date', dataObj?.end_date);
            setValue('patient_limit', dataObj?.patient_count);
            setValue('staff_id', dataObj?.staff_information);
            setValue('start_time', fTimeString(dataObj?.start_time));
            setValue('end_time', fTimeString(dataObj?.end_time));
            setValue('duration', dataObj?.duration);
            setValue('class_color', dataObj?.color);

            dispatch(GetApptServiceType())
              ?.unwrap()
              .then(({ data }) => {
                var selected = data?.data?.find((i) => i?.id === dataObj?.service_type);
                setSTypeList(data?.data);
                setValue('service_type', selected || null);
              });
            dispatch(
              handleClassDays({
                check: 'list',
                newArr: dataObj?.days_values,
              })
            );
            // console.log(dataObj?.recurring_appointment, 'dataObj?.recurring_appointment');

            dispatch(
              handleClassAvailabilityTable({
                check: 'fillViewData',
                newValue: dataObj?.recurring_appointment,
              })
            );

            dispatch(
              GetClassStaffSp({
                date: moment(dataObj?.start_date).format('DD-MM-YYYY'),
                practitioner_id: dataObj?.staff_information?.id,
                allow_multiple_appointments: dataObj?.staff_information?.allow_multiple_appointments || 0,
              })
            )
              .unwrap()
              .then(({ data }) => {
                if (data?.success) {
                  const findOne = data?.data?.find((i) => i?.id === dataObj?.speciality_information?.id);
                  setValue('speciality_id', findOne);
                }
              });
          }
        });
    }
  }, []);

  const handleEmptyValue = () => {
    setValue('end_date', '');
    weekArr?.map((_, index) => {
      dispatch(
        handleClassDays({
          check: 'add',
          newValue: false,
          index,
        })
      );
    });
  };

  const handleStaffOpen = () => {
    if (classPractitionerList?.length === 0) {
      dispatch(GetClassPractitioners());
    }
  };

  const handleStaffChange = (newValue) => {
    dispatch(handleClassAvailabilityTable({ check: 'empty' }));
    handleEmptyValue();
    if (newValue) {
      dispatch(
        GetClassStaffSp({
          date: moment(watch('start_date')).format('DD-MM-YYYY'),
          practitioner_id: newValue?.id,
          allow_multiple_appointments: newValue?.allow_multiple_appointments,
        })
      )
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setValue('speciality_id', data?.data[0]);
            // setValue('end_date', newValue);
          }
        });
    } else {
      setValue('speciality_id', '');
    }
  };

  const handleSpChange = (newValue) => {
    dispatch(handleClassAvailabilityTable({ check: 'empty' }));
    // dispatch(
    //   handleClassApptFormData({
    //     docId: watch('staff_id')?.id,
    //     classificationId: newValue?.classification?.id,
    //   })
    // );
    // dispatch(handleSubSpList(newValue?.sub_specialities));
  };

  const handleStartDate = (newValue) => {
    dispatch(handleClassAvailabilityTable({ check: 'empty' }));
    handleEmptyValue();
    setValue('start_date', newValue);
    // need to ask
    // if (newValue) {
    //   dispatch(
    //     GetClassStaffSp({
    //       date: moment(newValue).format('DD-MM-YYYY'),
    //       practitioner_id: watch('staff_id')?.id,
    //       allow_multiple_appointments: watch('staff_id')?.allow_multiple_appointments,
    //     })
    //   )
    //     .unwrap()
    //     .then(({ data }) => {
    //       if (data?.success) {
    //         setValue('speciality_id', data?.data[0]);
    //       }
    //     });
    // } else {
    //   setValue('speciality_id', '');
    // }
  };

  const handleStartTime = (newValue) => {
    dispatch(handleClassAvailabilityTable({ check: 'empty' }));
    handleEmptyValue();
    setValue('start_time', newValue);
    // setValue('end_date', watch('start_date'));
    var durationMinutes = watch('duration');
    var startTime = moment(newValue, 'h:mm A');
    var endTime = startTime.clone().add(durationMinutes, 'minutes');
    var endTimeStr = endTime.format('hh:mm A');
    setValue('end_time', endTimeStr);
  };

  const handleDuration = (newValue) => {
    dispatch(handleClassAvailabilityTable({ check: 'empty' }));
    handleEmptyValue();
    // setValue('end_date', watch('start_date'));
    var startTime = moment(watch('start_time'), 'h:mm A');
    var endTime = startTime.clone().add(newValue, 'minutes');
    var endTimeStr = endTime.format('hh:mm A');
    setValue('end_time', endTimeStr);
  };

  const handleAddAppClass = () => {
    if (!watch('name')) return toast.warn('Please add name.');
    const isClassRecurr = availabilityClassList?.find((i) => !i?.isAvailable);
    if (isClassRecurr) {
      toast.warn('Please remove unavailable slots.');
    } else if (availabilityClassList?.length <= 0) toast.warn('Appointments Should not be empty.');
    else if (!watch('service_type')?.id) toast.warn('Service type should not be empty.');
    else {
      var recuringArr = [];
      var daysArr = [];
      availabilityClassList?.map((recItem) => {
        // console.log(recItem?.appt_status);
        recuringArr.push({
          id: recItem?.id || '',
          date: recItem?.date,
          start_time: fTime24(recItem?.start_time),
          duration: recItem?.duration,
          end_time: fTime24(recItem?.end_time),
          practitioner_id: recItem?.practitioner_id,
          status: recItem?.isAvailable ? 'Available' : 'Not Available',
          appointment_status: recItem?.appt_status_information?.id || '',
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
          start_time: fTime24(watch('start_time')),
          duration: watch('duration'),
          end_time: fTime24(watch('end_time')),
          staff_id: watch('staff_id')?.id || '',
          speciality_id: watch('speciality_id')?.id || '',
          sub_speciality_id: watch('speciality_id')?.sub_specialities[0]?.id || '',
          service_type: watch('service_type')?.id,
          color: watch('class_color'),
          patients: [],
          billing: [],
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
    }
  };

  const handleServiceTypeOpen = () => {
    if (sTypelist?.length === 0) {
      dispatch(GetApptServiceType())
        ?.unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setSTypeList(data?.data);
          }
        });
    }
  };

  return (
    <>
      <Box sx={boxWrapper}>
        <Grid
          container
          spacing={2}
          component="form"
          noValidate
          // onSubmit={handleSubmit((data) => handleCheckAvailability(data))}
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
              isRequired={false}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
            <MuiAutoComplete
              name="staff_id"
              label={t('Practitioner')}
              isRequired={true}
              disableClearable={true}
              list={classPractitionerList || []}
              disabled={viewOnly}
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              getOptionLabel={(option) => option?.name || ''}
              changehandler={(newValue) => handleStaffChange(newValue)}
              onOpen={() => handleStaffOpen()}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
            <MuiAutoComplete
              name="speciality_id"
              label={t('Speciality')}
              isRequired={true}
              disableClearable={true}
              disabled={viewOnly || !watch('staff_id')?.id}
              list={classSPList}
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              getOptionLabel={(option) => option?.speciality_name || ''}
              changehandler={(newValue) => handleSpChange(newValue)}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
            <CustomDatePicker
              label="Date*"
              selected={watch('start_date')}
              onChange={(date) => handleStartDate(date)}
              disabled={viewOnly}
            />
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
            <CustomTimePicker label={t('From')} timeValue={watch('start_time')} getValue={handleStartTime} />
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
            <MuiAutoComplete
              name="duration"
              label={t('duration')}
              isRequired={true}
              disableClearable={true}
              list={[15, 30, 45, 60]}
              isOptionEqualToValue={(option, value) => option === value}
              getOptionLabel={(option) => option || ''}
              changehandler={(newValue) => handleDuration(newValue)}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
            <CustomTimePicker label={t('To')} disabled={true} timeValue={watch('end_time')} />
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
            <MuiTextField
              name="patient_limit"
              label={t('Patient Limit')}
              disabled={viewOnly}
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
            <MuiAutoComplete
              name="service_type"
              label={t('Service Type')}
              isRequired={true}
              disableClearable={true}
              list={sTypelist || []}
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              getOptionLabel={(option) => option?.name || ''}
              onOpen={() => handleServiceTypeOpen()}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4} lg={3} sx={colorStyle}>
            <input
              type="color"
              value={watch('class_color')}
              onChange={(e) => {
                e.preventDefault();
                setValue('class_color', e.target.value);
              }}
            />
          </Grid>
          {/* <Grid item xs={12} md={3}>
            <MuiCheckBox
              name="repeat_class"
              label={t('Repeat Class')}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid> */}

          {/* {watch('repeat_class') && ( */}
          <Grid item xs={12}>
            <ApptClassAvailability watch={watch} control={control} viewOnly={viewOnly} setValue={setValue} />
          </Grid>
          {/* )} */}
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
const serviceTypeList = [
  'Consultation',
  'Free Consultation',
  'Treatment',
  'Free Treatment',
  'Functional',
  'Home care',
  'Yoga',
  'Pilates',
  'Splint',
];

const colorStyle = {
  display: 'flex',
  justifyContent: 'flex-start',
  alignItems: 'center',
  input: {
    minWidth: '20%',
    // height: '80%',
  },
};
// const handleCheckAvailability = (data) => {
//   if (!watch('staff_id')?.id) toast.warn('Practitioner should not be empty.');
//   else if (!watch('start_date')) toast.warn('Date should not be empty.');
//   else {
//     var arr = [];
//     weekArr?.map((item) => {
//       if (item?.status) arr.push(item?.day);
//     });
//     var dayArr = getDaysArray(watch('start_date'), watch('end_date'), arr);
//     if (arr?.length <= 0) return toast.warn('Please select days.');
//     const body = {
//       business_unit_id: logedBuID,
//       session_per_day: 1,
//       session_interval: 'Day',
//       daysValues: arr,
//       start_date: moment(watch('start_date')).format('DD-MM-YYYY'),
//       end_date: moment(watch('end_date') || new Date()).format('DD-MM-YYYY'),
//       quantity: dayArr?.length, // all week days sum like sun 2 then mon 2 ... 2+2 = 4
//       no_of_session: 1,
//       start_time: fTime24(watch('start_time')),
//       duration: watch('duration') || '',
//       staff_id: watch('staff_id')?.id,
//     };
//     // console.log(body);
//     dispatch(GetClassRecurring(body))
//       .unwrap()
//       .then((response) => {
//         dispatch(
//           handleClassAvailabilityTable({
//             check: 'newList',
//             newValue: response?.data?.data,
//             startTime: watch('start_time'),
//             endTime: watch('end_time'),
//             duration: watch('duration') || '',
//           })
//         );
//       });
//   }
// };
