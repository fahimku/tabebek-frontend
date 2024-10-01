import { Box, Button, Divider, Grid, IconButton, InputAdornment, TextField, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiTextField from 'src/components/form/MuiTextField';
import AddIcon from '@mui/icons-material/Add';

import {
  AppointmentConsCharges,
  CreateAppt,
  CreateTempAppt,
  GetApptStaffSp,
  PatientApptCheck,
  StaffRosterBreaks,
  UpdateAppt,
} from '../config/AddUpdateApptApi';
import moment from 'moment';
import ApptPatientSearch from './ApptPatientSearch';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import { handleApptBulkServices, handleBillPackageService, handleStaffRosterBreak } from '../config/AddUpdateApptSlice';
import { fTime24 } from 'src/utils/formatTime';
import CancelApptModal from '../components/CancelApptModal';
import PatientAvailabilityModal from '../components/PatientAvailabilityModal';
import { handleAptBlockList, handleAptList } from 'src/features/schedules/appt-calendar/config/ApptCalendarSlice';

import { toast } from 'react-toastify';
import CustomTimePicker from 'src/components/ui/CustomTimePicker';
import RecurringAppt from '../recurring-appt';
import { fNumber } from 'src/utils/formatNumber';
import { PatientCredit, SinglePatientInsurance } from 'src/features/patients/config/PatientApi';
import ApptTempPatientFields from './ApptTempPatientFields';
import { HtmlTooltip } from 'src/services/shared/sharedStyle';
import {
  BookAppointment,
  GetPractitionerList,
  GetPractitionerSpecialty,
  UpdateAppointment,
} from '../../config/PatientAptApi';
import {
  handleOpenAptModel,
  handlePractitionerRosterInfo,
  handleSingleAptModelData,
} from '../../config/PatientAptSlice';
import TimeSlotModel from './TimeSlotModel';
import { ConnectingAirportsOutlined } from '@mui/icons-material';

const ApptDetails = ({ handleSubmit, control, reset, setValue, watch, setError, clearErrors, isapptEdit }) => {
  const dispatch = useDispatch();
  const {
    singleApptData,
    apptStaffList,
    apptSpList,
    consulServiceObj,
    recentStaffBreak,
    aptRecurringweek,
    recurringList,
    isRepeatAppt,
    patientApptAvailableObj,
    apptStaffRoster,
    apptStatusList,
    apptTypeList,
    apptServiceTypeList,
  } = useSelector((state) => state.AddUpdateApptSlice);
  const { selectedPatientInsurance } = useSelector((state) => state.PatientSlice);
  const { calSlotObj, selectedDay, viewType } = useSelector((state) => state.ApptCalendarSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const {
    patientData: { business_unit_information, id },
  } = useSelector((state) => state.PatientAuthSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const {
    practitionerRosterInfo,
    aptStatusList,
    aptTypeList,
    aptServiceTypeList,
    practitionerList,
    practitionerSpList,
    openAptModel,
    singleAptModelData,
  } = useSelector((state) => state.PatientAptSlice);

  const { appointment_status, patient_advance_balance, patient_due_balance } = roleHasPermissionList;
  const statusObj = apptStatusList?.find((i) => i?.id === singleApptData?.appointment_status);
  // const viewOnly = statusObj?.is_cancelled || statusObj?.no_edit || isapptEdit;
  const viewOnly = false;
  const buID = logedinBusinessunitList?.length > 0 ? logedinBusinessunitList[0]?.id : '';

  const [isCancelAppt, setCancelAppt] = useState(false);
  const [isPatientAvailable, setPatientAvailable] = useState(false);
  const [btnLoading, setBtnLoading] = useState(false);
  const [tempPatient, setTempPatient] = useState(false);
  const [open, setOpen] = useState(false);

  var availableBody = {
    start_time: fTime24(watch('start_time')),
    end_time: fTime24(watch('end_time')),
    appointment_id: singleApptData?.id || '',
    appointment_date: moment(watch('date')).format('DD-MM-YYYY'),
    patient_id: watch('patient_id')?.id,
  };

  const isPatientavailed = () => {
    if (watch('date') && watch('start_time') && watch('patient_id')?.id) {
      dispatch(PatientApptCheck(availableBody));
    }
  };

  const handleTypeOfPatient = (newValue) => {
    // insurance case
    var current_date = new Date(watch('date')).getTime();
    var exp_date = new Date(selectedPatientInsurance?.expiry_date).getTime();

    if (newValue === 'Insurance') {
      if (current_date > exp_date) {
        setValue('patient_type', 'Cash');
        toast.warn('Insurance expired.');
      } else {
        setValue('patient_type', newValue);
        dispatch(SinglePatientInsurance(watch('patient_id')?.id));
      }
    } else if (newValue === 'Credit') {
      setValue('patient_type', newValue || '');
      dispatch(PatientCredit(watch('patient_id')?.id));
    } else {
      setValue('patient_type', newValue);
    }

    setValue('patient_type', newValue);
    dispatch(
      handleBillPackageService({
        check: 'empty',
        item: consulServiceObj,
      })
    );
    setValue('charge_consultation', false);
  };

  const handleApptPractitioner = (newValue) => {
    setBtnLoading(true);
    setValue('staff_id', newValue);

    dispatch(
      GetPractitionerSpecialty({
        business_unit_id: business_unit_information?.id || '',
        date: moment().format('DD-MM-YYYY') || '',
        practitioner_id: newValue?.id || '',
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          setValue('speciality_id', data?.data && data?.data.length > 0 && data?.data[0]);
        }
      });
    setBtnLoading(false);

    // dispatch(
    //   GetPractitionerSpecialty({
    //     business_unit_id: business_unit_information?.id || '',
    //     date: moment().format('DD-MM-YYYY') || '',
    //     practitioner_id: (data?.data && data?.data.length > 0 && data?.data[0] && data?.data[0]?.id) || '',
    //   })
    // )
    //   .unwrap()
    //   .then(({ data }) => {
    //     if (data?.success && data?.data?.length > 0) {
    //       setValue('speciality_id', data?.data[0]);

    //       dispatch(
    //         StaffRosterBreaks({
    //           practitioner_id: newValue?.id,
    //           date: moment(watch('date')).format('DD-MM-YYYY'),
    //           allow_multiple_appointments: newValue?.allow_multiple_appointments,
    //         })
    //       )
    //         .unwrap()
    //         .then(({ data }) => {
    //           if (data?.success) {
    //             dispatch(
    //               handleStaffRosterBreak({
    //                 type: 'breakArr',
    //                 obj: data?.roster_info,
    //               })
    //             );
    //             const newObj = {
    //               id: singleApptData?.id,
    //             };
    //             if (newValue?.allow_multiple_appointments === 0 && singleApptData?.id) {
    //               dispatch(handleAptBlockList({ type: 'delete', event: newObj }));
    //               dispatch(handleStaffRosterBreak({ type: 'delete', event: newObj }));
    //             }
    //             setBtnLoading(false);
    //           } else {
    //             toast.warn('something went wrong.');
    //           }
    //         });
    //     } else {
    //       toast.warn('something went wrong.');
    //     }
    //   });
  };

  const handleApptDate = (newValue) => {
    setBtnLoading(true);
    availableBody.appointment_date = moment(newValue).format('DD-MM-YYYY');
    isPatientavailed();

    dispatch(
      StaffRosterBreaks({
        practitioner_id: watch('staff_id')?.id,
        date: moment(newValue).format('DD-MM-YYYY'),
        allow_multiple_appointments: watch('staff_id')?.allow_multiple_appointments,
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          dispatch(
            handleStaffRosterBreak({
              type: 'breakArr',
              obj: data?.roster_info,
            })
          );
        } else {
          toast.warn('something went wrong.');
        }
        setBtnLoading(false);
      });
  };

  const handleStartTime = (newValue) => {
    setValue('start_time', newValue);
    var durationMinutes = watch('duration');
    var startTime = moment(newValue, 'h:mm A');
    var endTime = startTime.clone().add(durationMinutes, 'minutes');
    var endTimeStr = endTime.format('hh:mm A');
    setValue('end_time', endTimeStr);
  };

  const handleDuration = (newValue) => {
    var startTime = moment(watch('start_time'), 'h:mm A');
    var endTime = startTime.clone().add(newValue, 'minutes');
    var endTimeStr = endTime.format('hh:mm A');
    setValue('end_time', endTimeStr);
  };

  const handleChargeConsultation = (newValue) => {
    if (!watch('patient_id')?.id) {
      setError('patient_id', true);
    } else if (newValue) {
      dispatch(AppointmentConsCharges(watch('staff_id')?.id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(
              handleBillPackageService({
                check: 'addService',
                item: data?.data,
              })
            );
            setValue('charge_consultation', true);
            setValue('service_type', 'Consultation');
            clearErrors('patient_id');
          } else {
            setValue('charge_consultation', false);
          }
        });
    } else {
      dispatch(
        handleBillPackageService({
          check: 'removeConst',
        })
      );
    }
  };

  const handleRecurringArr = () => {
    var dayArr = [];
    aptRecurringweek?.map((item) => {
      if (item?.status) dayArr.push(item?.day);
    });
    const arr = [];
    recurringList?.map((i) => {
      arr.push({
        id: i?.id || '',
        date: moment(i?.date).format('DD-MM-YYYY'),
        start_time: fTime24(watch('start_time')),
        duration: watch('duration'),
        end_time: fTime24(watch('end_time')),
        practitioner_id: i?.practitioner_id,
      });
    });
    const newRecurrObj = {
      recurring_id: singleApptData?.recuring_appointment?.id,
      days: dayArr,
      week_count: arr?.length,
      appointments: arr,
      end_date: moment(watch('till_date')).format('DD-MM-YYYY') || '',
    };
    return newRecurrObj;
  };

  const checkBlockTime = () => {
    var s1 = moment(watch('start_time'), 'h:mm A').clone().add(1, 'minutes');
    var e1 = moment(watch('end_time'), 'h:mm A').clone().subtract(1, 'minutes');
    const startTime = moment(s1, 'HH:mm');
    const endTime = moment(e1, 'HH:mm');

    const isBlock = [
      ...(practitionerRosterInfo?.class_time || []),
      ...(practitionerRosterInfo?.custom_break || []),
      ...(practitionerRosterInfo?.book_time || []),
      ...(practitionerRosterInfo?.temp_break || []),
    ]?.find((i) => {
      const sTime = moment(i?.start_time, 'HH:mm');
      const eTime = moment(i?.end_time, 'HH:mm');

      const isStart = startTime.isBetween(sTime, eTime) || startTime.isSame(sTime, eTime);
      const isEnd = endTime.isBetween(sTime, eTime) || endTime.isSame(sTime, eTime);
      const isStart1 = sTime.isBetween(startTime, endTime) || sTime.isSame(startTime, endTime);
      const isEnd1 = eTime.isBetween(startTime, endTime) || eTime.isSame(startTime, endTime);
      // console.log({ isStart, isEnd, isStart1, isEnd1 });
      return isStart || isEnd || isStart1 || isEnd1;
    });
    return isBlock;
  };

  const handleAppointment = (data) => {
    console.log(
      'data',
      data['start_time'],
      data['end_time'],
      moment(data.start_time).isValid(),
      moment(data.end_time).isValid()
    );
    if (
      !data['start_time'] ||
      !data['end_time'] ||
      !moment(data.start_time, 'HH:mm:ss', true).isValid() ||
      !moment(data.end_time, 'HH:mm:ss', true).isValid()
    ) {
      return toast.warn('Please select the time.');
    }

    const isBlock = checkBlockTime();
    // const isRecurringUnAvailable = recurringList?.find((i) => !i?.isAvailable);

    const s1 = moment(fTime24(practitionerRosterInfo?.roster?.start_time), 'h:mm A');
    const e1 = moment(fTime24(practitionerRosterInfo?.roster?.end_time), 'h:mm A');
    // console.log({ apptStaffRoster });

    const s2 = moment(fTime24(data?.start_time), 'h:mm A');
    const e2 = moment(fTime24(data?.end_time), 'h:mm A');
    // console.log({ s1, e1, s2, e2 });
    // const startTimeHours = s2.hours();
    // const startTimeMinutes = s2.minutes();

    // const endTimeHours = e2.hours() === 0 ? 23 : e2.hours();
    // const endTimeMinutes = e2.minutes() === 0 ? 59 : e2.minutes();
    // const isNextDate = endTimeHours * 60 + endTimeMinutes <= startTimeHours * 60 + startTimeMinutes;
    // console.log({ endTimeHours, endTimeMinutes, startTimeHours, startTimeMinutes });

    // var endTime = `${endTimeHours}:${endTimeMinutes}`;
    if (!practitionerRosterInfo?.roster?.available_status) {
      toast.warn('Practitioner not available.');
    } else if (s2.isBefore(s1) || e1.isBefore(e2)) {
      toast.warn('This time is out of schedule.');
    } else if (isBlock) {
      toast.warn('The slot is not available.');
    }
    //  else if (isBlock?.reason) {
    //   toast.warn(isBlock?.reason);
    // }

    // else if (isNextDate) {
    //   toast.warn('Midnight appointment not allowed.');
    // }

    // else if (patientApptAvailableObj) return setPatientAvailable(true);

    // else if (isRecurringUnAvailable) {
    //   toast.warn('Recurring schedule is unavailable.');
    // }
    else {
      const obj = {
        business_unit_id: data?.business_unit_id || '',
        staff_id: data?.staff_id?.id || '', // doctor
        specialty_id: data?.speciality_id?.id || '',
        sub_specialty_id: data?.speciality_id?.sub_specialities[0]?.id || '',
        appointment_date: data.date ? moment(data.date).format('DD-MM-YYYY') : '',
        visit_type: data?.visit_type || '',
        appointment_type: data?.appointment_type?.id || '',
        appointment_status: data?.appointment_status?.id || '',
        start_time: data.start_time ? moment(data?.start_time, 'hh:mm A').format('HH:mm') : '',
        end_time: data.end_time ? moment(data?.end_time, 'hh:mm A').format('HH:mm') : '',
        duration: data?.duration || '',
        service_type: data?.service_type?.id || '',
        comment: data?.comment || '',

        patient_id: data.patient_id || '',
        patient_mrn: data?.patient_mrn || '',
        patient_type: data?.patient_type || '',
        appointment_id: '', // blank
        appointment_unique_id: 2121,
      };

      dispatch(
        singleAptModelData ? UpdateAppointment({ id: singleAptModelData?.id || '', ...obj }) : BookAppointment(obj)
      )
        .unwrap()
        .then(({ data }) => {
          if (data.success) {
            reset();
            dispatch(handleOpenAptModel(false));

            if (singleAptModelData) {
              dispatch(handleSingleAptModelData(null));
              dispatch(handlePractitionerRosterInfo(null));
            }
          }
        });
    }

    // } else {
    //   var apptDate = moment(data?.date).format('YYYY-MM-DD');
    //   var filterDate = moment(new Date(selectedDay)).format('YYYY-MM-DD');
    //   const date1 = moment(apptDate);
    //   const date2 = moment(filterDate);
    //   var recurringObj = null;
    //   if (recurringList?.length > 0) {
    //     recurringObj = watch('repeat_appt') ? handleRecurringArr() : null;
    //   }
    //   const subSpValue =
    //     data?.speciality_id?.sub_specialities?.length > 0 ? data?.speciality_id?.sub_specialities[0]?.id : '';

    //   const body = {
    //     id: singleApptData?.id,
    //     apptObj: {
    //       appointment_id: '',
    //       patient_id:
    //         {
    //           ...data?.patient_id,
    //           register_type: 'Permanent',
    //         } || null,
    //       patient_type: data?.patient_type || '',
    //       visit_type: data?.visit_type || '',
    //       appointment_status: data?.appointment_status?.id || '',
    //       appointment_date: moment(data?.date).format('DD-MM-YYYY') || '',
    //       start_time: fTime24(data?.start_time) || '',
    //       duration: data?.duration || '',
    //       end_time: fTime24(data?.end_time) || '',
    //       service_type: data?.service_type?.id || '',
    //       appointment_type: data?.appointment_type?.id || '',
    //       reminder_profile: '',
    //       staff_id: data?.staff_id?.id || '',
    //       specialty_id: data?.speciality_id?.id || '',
    //       sub_specialty_id: subSpValue,
    //       comment: data?.comment || '',
    //       visit_id: data?.visit_id || '',
    //       allow_sms: data?.allow_sms || false,
    //       request_id: '',
    //       appointment_unique_id: '',
    //       charge_consultation: data?.charge_consultation,
    //       patient_confirmed: data?.patient_confirmed || false,
    //       recuring_appointment: recurringObj,
    //     },
    //   };
    //   if (singleApptData?.id) {
    //     dispatch(UpdateAppt(body))
    //       .unwrap()
    //       .then(({ data }) => {
    //         if (data?.success) {
    //           if (watch('staff_id')?.allow_multiple_appointments === 0) {
    //             dispatch(handleAptBlockList({ type: 'add', newAptObj: data?.data }));
    //           }
    //           if (date1.isSame(date2, 'day') || viewType === 'week') {
    //             dispatch(
    //               handleAptList({
    //                 type: 'addUpdate',
    //                 newAptObj: data?.data,
    //               })
    //             );
    //           } else {
    //             dispatch(
    //               handleAptList({
    //                 type: 'aptDelete',
    //                 newAptObj: {
    //                   ...data?.data,
    //                   staff_id: {
    //                     id: data?.data?.staff_id?.id,
    //                   },
    //                 },
    //                 prevStartTime: singleApptData?.start_time?.start_time,
    //               })
    //             );
    //           }
    //         }
    //       });
    //   } else {
    //     if (tempPatient) {
    //       var tempObj = {
    //         iqama_id_no: watch('iqama_id_no') || '',
    //         name: watch('name') || '',
    //         phone: watch('phone') || '',
    //         country_id: watch('country_id')?.value || '',
    //         visit_type: data?.visit_type || '',
    //         appointment_status: data?.appointment_status?.id || '',
    //         appointment_date: moment(data?.date).format('DD-MM-YYYY') || '',
    //         start_time: fTime24(data?.start_time) || '',
    //         duration: data?.duration || '',
    //         end_time: fTime24(data?.end_time) || '',
    //         service_type: data?.service_type?.id || '',
    //         appointment_type: data?.appointment_type?.id || '',
    //         staff_id: data?.staff_id?.id || '',
    //         specialty_id: data?.speciality_id?.id || '',
    //         sub_specialty_id: subSpValue,
    //         comment: data?.comment || '',
    //         appointment_unique_id: '',
    //         patient_confirmed: data?.patient_confirmed || false,
    //       };
    //       dispatch(CreateTempAppt(tempObj))
    //         .unwrap()
    //         .then(({ data }) => {
    //           if (data?.success) {
    //             if (watch('staff_id')?.allow_multiple_appointments === 0) {
    //               dispatch(handleAptBlockList({ type: 'add', newAptObj: data?.data }));
    //             }
    //             if (date1.isSame(date2, 'day') || viewType === 'week') {
    //               dispatch(handleAptList({ type: 'addUpdate', newAptObj: data?.data }));
    //             }
    //           }
    //         });
    //     } else {
    //       const cbody = {
    //         ...body.apptObj,
    //         business_unit_id: buID,
    //       };
    //       dispatch(CreateAppt(cbody))
    //         .unwrap()
    //         .then(({ data }) => {
    //           if (data?.success) {
    //             if (watch('staff_id')?.allow_multiple_appointments === 0) {
    //               dispatch(handleAptBlockList({ type: 'add', newAptObj: data?.data }));
    //             }
    //             if (date1.isSame(date2, 'day') || viewType === 'week') {
    //               dispatch(handleAptList({ type: 'addUpdate', newAptObj: data?.data }));
    //             }
    //           }
    //         });
    //     }
    //   }
    // }
  };

  useEffect(() => {
    dispatch(GetPractitionerList(business_unit_information?.id || ''))
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          if (singleAptModelData) {
            setValue('staff_id', singleAptModelData.staff_id || '');
          } else {
            setValue('staff_id', data?.data && data?.data.length > 0 && data?.data[0]);
          }
          const dateValue = watch('date');
          const formattedDate =
            dateValue && moment(dateValue).isValid()
              ? moment(dateValue).format('DD-MM-YYYY')
              : moment().format('DD-MM-YYYY');

          dispatch(
            GetPractitionerSpecialty({
              business_unit_id: business_unit_information?.id || '',
              date: formattedDate,
              practitioner_id:
                (singleAptModelData
                  ? singleAptModelData?.staff_id?.id
                  : data?.data && data?.data.length > 0 && data?.data[0] && data?.data[0]?.id) || '',
            })
          )
            .unwrap()
            .then(({ data }) => {
              if (data.success) {
                if (singleAptModelData) {
                  const obj = {
                    ...singleAptModelData.speciality_information,
                    sub_specialities: [singleAptModelData.sub_specialty_id],
                  };
                  setValue('speciality_id', obj);
                  dispatch(handlePractitionerRosterInfo(data.roster_info));
                } else {
                  setValue('speciality_id', data?.data && data?.data.length > 0 && data?.data[0]);
                }
              }
            });
        }
      });
  }, []);
  const formatTime = (time) => {
    const formattedTime = moment(time, 'HH:mm:ss');
    return formattedTime.isValid() ? formattedTime.format('hh:mm A') : '-';
  };
  return (
    <>
      <Box sx={detailStyle} component="form" noValidate onSubmit={handleSubmit(handleAppointment)}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={4}>
            <MuiAutoComplete
              name="patient_type"
              label={t('patient_type')}
              disableClearable={true}
              isRequired={true}
              // disabled={singleApptData?.id}
              list={pTypeList}
              isOptionEqualToValue={(option, value) => option === value}
              getOptionLabel={(option) => option}
              changehandler={(newValue) => handleTypeOfPatient(newValue)}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>

          <Grid item xs={12} md={4}>
            <MuiAutoComplete
              name="staff_id"
              label={t('practitioner')}
              disableClearable={true}
              isRequired={true}
              disabled={viewOnly}
              //aptViewFrom !== 'apptList' ||
              list={practitionerList || []}
              getOptionLabel={(option) => option?.name || ''}
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              changehandler={(newValue) => handleApptPractitioner(newValue)}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiAutoComplete
              name="speciality_id"
              label={t('speciality')}
              isRequired={true}
              disabled={viewOnly}
              disableClearable={true}
              list={practitionerSpList || []}
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              getOptionLabel={(option) => option?.speciality_name || ''}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            {/* <CustomDatePicker
              label={t('date')}
              selected={watch('date')}
              onChange={(date) => {
                handleApptDate(date);
              }}
            /> */}
            <MuiDatePicker
              name="date"
              label={t('date')}
              disabled={viewOnly}
              inputFormat="dd-MM-yyyy"
              isRequired={true}
              handleChange={(newValue) => handleApptDate(newValue)}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiAutoComplete
              name="visit_type"
              label={t('visit_type')}
              disabled={viewOnly}
              disableClearable={true}
              placeholder="Choose"
              isOptionEqualToValue={(option, value) => option === value}
              list={visitTypeList}
              getOptionLabel={(option) => option}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiAutoComplete
              name="appointment_type"
              label={t('appointment_type')}
              isRequired={true}
              disableClearable={true}
              disabled={viewOnly}
              placeholder="Choose"
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              // list={apptTypeList}
              list={aptTypeList || []}
              getOptionLabel={(option) => option?.name || ''}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiAutoComplete
              name="appointment_status"
              label={t('appointment_status')}
              isRequired={true}
              disableClearable={true}
              // disabled={viewOnly || !appointment_status?.edit}
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              list={aptStatusList || []}
              getOptionLabel={(option) => option?.name || ''}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          {/* <Grid item xs={12} md={4}>
            <CustomTimePicker
              label={t('from')}
              timeValue={watch('start_time')}
              getValue={handleStartTime}
              disabled={viewOnly}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiAutoComplete
              name="duration"
              label={t('duration')}
              isRequired={true}
              disableClearable={true}
              disabled={viewOnly}
              list={calSlotObj?.duration?.split(',')}
              isOptionEqualToValue={(option, value) => option === value}
              getOptionLabel={(option) => option || ''}
              changehandler={(newValue) => handleDuration(newValue)}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <CustomTimePicker label={t('to')} disabled={true} timeValue={watch('end_time')} />
          </Grid> */}

          <Grid item xs={12} md={4} sx={{ display: 'flex' }}>
            <TextField
              label={t('time')}
              size="small"
              fullWidth
              focused
              variant="outlined"
              value={`${formatTime(watch('start_time'))} - ${formatTime(watch('end_time'))}`}
              formatTime
              disabled
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton color="primary" onClick={() => setOpen(true)}>
                      <AddIcon />
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            {open && (
              <TimeSlotModel
                open={open}
                setOpen={setOpen}
                startTime={practitionerRosterInfo?.roster?.start_time || '00:00:00'}
                endTime={practitionerRosterInfo?.roster?.end_time || '23:00:00'}
                selectedStartTime={watch('start_time')}
                selectedEndTime={watch('end_time')}
                onSave={(startT, endT) => {
                  setValue('start_time', startT);
                  setValue('end_time', endT);
                }}
                onReset={() => {
                  setValue('start_time', '');
                  setValue('end_time', '');
                }}
                busySlots={[
                  ...(practitionerRosterInfo?.class_time || []),
                  ...(practitionerRosterInfo?.custom_break || []),
                  ...(practitionerRosterInfo?.book_time || []),
                  ...(practitionerRosterInfo?.temp_break || []),
                ]}
              />
            )}
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiAutoComplete
              name="service_type"
              label={t('service_type')}
              isRequired={true}
              disableClearable={true}
              disabled={viewOnly}
              list={aptServiceTypeList || []}
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              getOptionLabel={(option) => option?.name || ''}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              name="comment"
              label={t('notes')}
              multiline={true}
              disabled={viewOnly}
              rows={2}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} sx={{ display: 'flex' }}>
            <Button
              variant="outlined"
              disabled={btnLoading}
              type="submit"
              sx={{
                width: '6rem',
                height: '2.2rem',
                marginLeft: 'auto',
              }}
            >
              {t('save')}
            </Button>
          </Grid>
        </Grid>

        {/* {watch('repeat_appt') && <RecurringAppt control={control} watch={watch} />} */}
        {/* <Box className="footerBtnStyle"> */}
        {/* {singleApptData?.id && !viewOnly && (
            <Button
              variant="outlined"
              color="error"
              type="button"
              sx={{
                width: '6rem',
                height: '2.2rem',
              }}
              onClick={() => setCancelAppt(true)}
            >
              {t('cancel')}
            </Button>
          )} */}
        {/* {!viewOnly && (
            
          )} */}
        {/* </Box> */}
      </Box>

      {/* {isCancelAppt && <CancelApptModal open={isCancelAppt} close={() => setCancelAppt(false)} />}
      {isPatientAvailable && (
        <PatientAvailabilityModal open={isPatientAvailable} close={() => setPatientAvailable(false)} />
      )} */}
    </>
  );
};

export default ApptDetails;

const pTypeList = ['Cash', 'Insurance', , 'Credit'];

const visitTypeList = ['Standard', 'Followup'];

export const appointmentTypeList = [
  'Standard Appt',
  'First Appt',
  'New Appt',
  'Walk-in',
  // 'Teleconsult New Appt',
  // 'Teleconsult Follow-up Appt',
  // 'Vaccination New Appt',
  // 'Vaccination New Walk-in',
  // 'Vaccination Follow-up Appt',
  // 'Vaccination Follow-up Walk-in',
  // 'Lab Appt',
  // 'Lab Walk-in',
  // 'Radio Appt',
  // 'Radio Walk-in',
  // 'Emergency Walk-in',
  // 'Emergency Ambulance',
];

export const appointmentStatusList = [
  'Scheduled',
  'Confirmed',
  'No Show',
  'Arrived',
  'In Progress',
  'Completed',
  // 'Visited',
  // 'Cancelled',
  // 'Walk In',
];

const detailStyle = {
  display: 'flex',
  justifyContent: 'flex-start',
  flexWrap: 'wrap',
  marginTop: '1.5rem',
  '.section1': {
    width: {
      sx: '100%',
      md: '80%',
    },
  },
  '.ddStyle': {
    mx: '1rem',
    my: '0px',
    marginTop: '-24px',
    marginBottom: '-24px',
  },
  '.section2': {
    width: {
      sx: '100%',
      md: '15%',
    },
    '.MuiFormControlLabel-root': {
      marginRight: '0px',
    },
  },
  '.footerBtnStyle': {
    display: 'flex',
    justifyContent: 'flex-end',
    alignItems: 'end',
    marginTop: '2rem !important',
    marginBottom: '2rem !important',
    width: '100%',
  },
};

export const apptPatientStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  '.pType': {
    width: '81%',
  },
  // '.addPatient': {
  //   // padding: '8px 8px',
  //   // borderRadius: '5px',
  //   // marginRight: '5px',
  //   backgroundColor: (t) => t.palette.grey[300],
  //   // backgroundColor: (t) => t.palette.grey[300],
  //   // color: (t) => t.palette.primary.main,
  // },
  '.balanceText': {
    fontSize: '14px',
    fontSize: '12px',
    textTransform: 'capitalize',
  },
};

const addPatientStyle = {
  backgroundColor: (t) => t.palette.grey[300],
};

// inside update appt if condition
// if (tempAptData?.id) {
//   dispatch(
//     handleOnlineRequestList({
//       id: tempAptData?.id,
//       status: 'Approved',
//       type: 'update',
//     })
//   );
// }

// if (watch('staff_id')?.allow_multiple_appointments === 0) {
//   console.log(data?.data);
//   dispatch(
//     handleAptBlockList({
//       type: 'update',
//       eventId: data?.data?.id,
//       newObj: {
//         start_time: data?.data?.start_time,
//         end_time: data?.data?.end_time,
//       },
//     })
//   );
// }
