import { AccordionDetails, AccordionSummary, Box, Button, Divider, Grid, IconButton, Typography } from '@mui/material';
import { setDefaultNamespace, t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiTextField from 'src/components/form/MuiTextField';
import AddIcon from '@mui/icons-material/Add';
import CreateIcon from '@mui/icons-material/Create';
import {
  AppointmentConsCharges,
  CreateAppt,
  CreateTempAppt,
  GetApptStaffSp,
  PatientApptCheck,
  SendRespndioApptMsg,
  StaffRosterBreaks,
  UpdateAppt,
  ViewSingleAppt,
} from '../config/AddUpdateApptApi';
import moment from 'moment';
import ApptPatientSearch from './ApptPatientSearch';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import {
  handleApptBulkServices,
  handleApptData,
  handleAptFrom,
  handleBillPackageService,
  handleCalSlot,
  handleNote,
  handleStaffRosterBreak,
  setApptModal,
} from '../config/AddUpdateApptSlice';
import { fTime24, fTimeString } from 'src/utils/formatTime';
import CancelApptModal from '../components/CancelApptModal';
import PatientAvailabilityModal from '../components/PatientAvailabilityModal';
import { handleAptBlockList, handleAptList, isRangeBlocked } from '../../appt-calendar/config/ApptCalendarSlice';
import { toast } from 'react-toastify';
import CustomTimePicker from 'src/components/ui/CustomTimePicker';
import RecurringAppt from '../recurring-appt';
import { fNumber } from 'src/utils/formatNumber';
import { PatientCredit, SinglePatientInsurance } from 'src/features/patients/config/PatientApi';
import ApptTempPatientFields from './ApptTempPatientFields';
import { AccordionStyle, HeadTitle, HtmlTooltip } from 'src/services/shared/sharedStyle';
import { ViewApptInReSchdle } from '../../re-schedule-appt/config/RescheduleApptApi';
import { handleIsReschModal } from '../../re-schedule-appt/config/RescheduleApptSlice';
import EditNotesTable from './EditNotesTable';
import { Add, ExpandMore } from '@mui/icons-material';
// import NxtPrevAppts from './NxtPrevAppts';

const ApptDetails = ({ handleSubmit, control, setValue, watch, setError, clearErrors, viewOnly, updateApptApi }) => {
  const dispatch = useDispatch();
  const {
    singleApptData,
    apptStaffList,
    apptSpList,
    consulServiceObj,
    recentStaffBreak,
    singleBlockSlots,
    aptRecurringweek,
    recurringList,
    isRepeatAppt,
    patientApptAvailableObj,
    apptStaffRoster,
    apptStatusList,
    apptTypeList,
    apptServiceTypeList,
    waitingReqData,
  } = useSelector((state) => state.AddUpdateApptSlice);
  const { selectedPatientInsurance } = useSelector((state) => state.PatientSlice);
  const { calSlotObj, selectedDay, viewType, apptFilterObj } = useSelector((state) => state.ApptCalendarSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { appointment_status, patient_advance_balance, patient_due_balance, appointment_notes } = roleHasPermissionList;
  const buObj = logedinBusinessunitList?.length > 0 ? logedinBusinessunitList[0] : null;

  const [isCancelAppt, setCancelAppt] = useState(false);
  const [isPatientAvailable, setPatientAvailable] = useState(false);
  const [btnLoading, setBtnLoading] = useState(false);
  const [tempPatient, setTempPatient] = useState(false);
  const [data, setData] = useState([]);
  const idsStatusArray = buObj?.allow_appointment_status?.split(',')?.map(Number);
  const filteredStatusArray = apptStatusList?.filter((item) => idsStatusArray?.includes(item?.id));

  const idServiceArray = buObj?.allow_service_type?.split(',')?.map(Number);
  const filteredServiceArray = apptServiceTypeList?.filter((item) => idServiceArray?.includes(item?.id));

  var availableBody = {
    start_time: fTime24(watch('start_time')),
    end_time: fTime24(watch('end_time')),
    appointment_id: singleApptData?.id || '',
    appointment_date: moment(watch('date')).format('DD-MM-YYYY'),
    patient_id: watch('patient_id')?.id || '',
    appointment_status: watch('appointment_status')?.id,
  };

  console.log({ aptRecurringweek: aptRecurringweek?.some(item => item.status === true) });

  const isSelectedDay = aptRecurringweek?.some(item => item.status === true);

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
    dispatch(
      handleBillPackageService({
        check: 'empty',
      })
    );
    dispatch(
      handleApptBulkServices({
        check: 'empty',
      })
    );
    dispatch(
      GetApptStaffSp({
        date: moment(watch('date')).format('DD-MM-YYYY'),
        practitioner_id: newValue?.id,
        allow_multiple_appointments: newValue?.allow_multiple_appointments,
      })
    )
      .unwrap()
      .then((response) => {
        const data = response?.result?.data || null;
        console.log(data);
        if (data?.success && data?.data?.length > 0) {
          setValue('speciality_id', data?.data[0]);

          dispatch(
            handleStaffRosterBreak({
              type: 'breakArr',
              obj: data?.roster_info,
            })
          );
          const newObj = {
            id: singleApptData?.id,
          };
          if (newValue?.allow_multiple_appointments === 0 && singleApptData?.id) {
            // dispatch(handleAptBlockList({ type: 'delete', event: newObj }));
            // dispatch(handleStaffRosterBreak({ type: 'delete', event: newObj }));
            // dispatch(
            //   handleStaffRosterBreak({
            //     type: 'list',
            //     blockSlots: newBlockArr,
            //     obj: selectedRoster?.roster_info,
            //   })
            // );
          }
          setBtnLoading(false);

          // dispatch(
          //   StaffRosterBreaks({
          //     practitioner_id: newValue?.id,
          //     date: moment(watch('date')).format('DD-MM-YYYY'),
          //     allow_multiple_appointments: newValue?.allow_multiple_appointments,
          //   })
          // )
          //   .unwrap()
          //   .then(({ data }) => {
          //     if (data?.success) {
          //       dispatch(
          //         handleStaffRosterBreak({
          //           type: 'breakArr',
          //           obj: data?.roster_info,
          //         })
          //       );
          //       const newObj = {
          //         id: singleApptData?.id,
          //       };
          //       if (newValue?.allow_multiple_appointments === 0 && singleApptData?.id) {
          //         dispatch(handleAptBlockList({ type: 'delete', event: newObj }));
          //         dispatch(handleStaffRosterBreak({ type: 'delete', event: newObj }));
          //       }
          //       setBtnLoading(false);
          //     } else {
          //       toast.warn('something went wrong.');
          //     }
          //   });
        } else {
          toast.warn('something went wrong.');
        }
      });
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

    // Check if endTime is exactly 12:00 AM
    if (endTime.format('hh:mm A') === '12:00 AM' && startTime.format('A') === 'PM') {
      endTime = endTime.clone().set({ hour: 23, minute: 59 }); // Set to 11:59 PM
    }

    var endTimeStr = endTime.format('hh:mm A');
    setValue('end_time', endTimeStr);
  };

  const handleDuration = (newValue) => {
    var startTime = moment(watch('start_time'), 'h:mm A');
    var endTime = startTime.clone().add(newValue, 'minutes');
    // Check if endTime is exactly 12:00 AM
    if (endTime.format('hh:mm A') === '12:00 AM' && startTime.format('A') === 'PM') {
      endTime = endTime.clone().set({ hour: 23, minute: 59 }); // Set to 11:59 PM
    }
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
        appointment_status: i?.appointment_status || watch('appointment_status')?.id,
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

  const convertTimeToISO = (timeString) => {
    const todayDate = moment(watch('date')).format('YYYY-MM-DD');
    const fullDateTime = `${todayDate} ${timeString}`;
    const dateWithTime = moment(fullDateTime, 'YYYY-MM-DD hh:mmA');
    return dateWithTime;
  };

  const handleAppointment = (data) => {
    if (!apptStaffRoster?.roster?.available_status) {
      toast.warn('Practitioner not available.');
      return;
    }
    const isBlocked = isRangeBlocked(
      convertTimeToISO(watch('start_time')),
      convertTimeToISO(watch('end_time')),
      data?.staff_id?.id,
      singleBlockSlots
    );
    // console.log(
    //   { isBlocked },
    //   convertTimeToISO(watch('start_time')),
    //   convertTimeToISO(watch('end_time')),
    //   data?.staff_id?.id,
    //   singleBlockSlots
    // );
    // return;
    if (isBlocked?.status) {
      toast.warn(`This slot is not available. Reason: ${isBlocked?.reason}`);
      return;
    }
    if (watch("repeat_appt") && (recurringList?.length === 0 || !isSelectedDay)) {
      toast.warn("Please, select recurring appointment");
      return;
    }
    var startTime = moment(data?.start_time, 'h:mm A');
    var endTime = moment(data?.end_time, 'h:mm A');

    // // Case 1: Allow appointments starting and ending on the same day
    // if (startTime.format('A') === 'AM' && endTime.format('A') === 'AM') {
    //   console.log('Valid appointment (AM to AM)');
    // } else if (startTime.format('A') === 'PM' && endTime.format('A') === 'PM') {
    //   console.log('Valid appointment (PM to PM)');
    // }
    // // Case 2: Allow appointments that start at 12:00 AM and go into AM hours
    // else if (startTime.format('hh:mm A') === '12:00 AM' && endTime.format('A') === 'AM') {
    //   console.log('Valid appointment (12:00 AM to AM)');
    // }
    // Case 3: Block appointments that go from PM into the next day (e.g., 11:50 PM - 12:15 AM)
    if (
      startTime.format('A') === 'PM' &&
      endTime.format('A') === 'AM'
      // endTime.format('A') === 'AM' && endTime.hour() === 0 && endTime.minute() > 0
    ) {
      toast.warn('End time cannot be on the next day!');
      return;
    }
    const isRecurringUnAvailable = recurringList?.find((i) => !i?.isAvailable);
    // console.log(isBlock, 'isBlock');

    // const endTimeHours = e2.hours() === 0 ? 23 : e2.hours();
    // const endTimeMinutes = e2.minutes() === 0 ? 59 : e2.minutes();
    // const isNextDate = endTimeHours * 60 + endTimeMinutes <= startTimeHours * 60 + startTimeMinutes;
    // console.log({ endTimeHours, endTimeMinutes, startTimeHours, startTimeMinutes });

    // var endTime = `${endTimeHours}:${endTimeMinutes}`;

    // else if (isNextDate) {
    //   toast.warn('Midnight appointment not allowed.');
    // }
    if (patientApptAvailableObj) {
      setPatientAvailable(true);
      return;
    }
    if (isRecurringUnAvailable) {
      toast.warn('Recurring schedule is unavailable.');
      return;
    }


    var apptDate = moment(data?.date).format('YYYY-MM-DD');
    var filterDate = moment(new Date(selectedDay)).format('YYYY-MM-DD');
    const date1 = moment(apptDate);
    const date2 = moment(filterDate);
    var recurringObj = null;
    if (recurringList?.length > 0) {
      recurringObj = watch('repeat_appt') ? handleRecurringArr() : null;
    }
    const subSpValue =
      data?.speciality_id?.sub_specialities?.length > 0 ? data?.speciality_id?.sub_specialities[0]?.id : '';

    const body = {
      id: singleApptData?.id,
      apptObj: {
        appointment_id: '',
        patient_id:
          {
            ...data?.patient_id,
            register_type: 'Permanent',
          } || null,
        patient_type: data?.patient_type || '',
        bill_type: 'Cash',
        visit_type: data?.visit_type || '',
        appointment_status: data?.appointment_status?.id || '',
        appointment_date: moment(data?.date).format('DD-MM-YYYY') || '',
        start_time: fTime24(data?.start_time) || '',
        duration: data?.duration || '',
        end_time: fTime24(data?.end_time) || '',
        service_type: data?.service_type?.id || '',
        appointment_type: data?.appointment_type?.id || '',
        reminder_profile: '',
        staff_id: data?.staff_id?.id || '',
        specialty_id: data?.speciality_id?.id || '',
        sub_specialty_id: subSpValue,
        comment: data?.comment || '',
        visit_id: data?.visit_id || '',
        allow_sms: data?.allow_sms || false,
        request_id: '',
        appointment_unique_id: '',
        charge_consultation: data?.charge_consultation,
        patient_confirmed: data?.patient_confirmed || false,
        recuring_appointment: recurringObj,
        telehealth_status: data?.staff_id?.allow_tele_health_appointment === 1 ? data?.telehealth_status : 'In Person',
        business_unit_id: buObj?.id,
        send_email: data?.send_email || false,
        allow_whatsapp: data?.send_whatsapp || false,
      },
    };
    if (singleApptData?.id) {
      dispatch(UpdateAppt(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(ViewSingleAppt(singleApptData?.id))
              .unwrap()
              .then(({ data }) => {
                if (data?.success) {
                  setData(data?.data);

                  setValue('comment', '');
                }
              });

            if (watch('staff_id')?.allow_multiple_appointments === 0) {
              dispatch(handleAptBlockList({ type: 'add', newAptObj: data?.data }));
              dispatch(handleStaffRosterBreak({ type: 'add', newAptObj: data?.data }));
            }
            if (date1.isSame(date2, 'day') || viewType === 'week') {
              dispatch(
                handleAptList({
                  type: 'addUpdate',
                  newAptObj: data?.data,
                })
              );
            } else {
              dispatch(
                handleAptList({
                  type: 'aptDelete',
                  newAptObj: {
                    ...data?.data,
                    staff_id: {
                      id: data?.data?.staff_id?.id,
                    },
                  },
                  prevStartTime: singleApptData?.start_time?.start_time,
                })
              );
            }
            // handleClose();
          }
        });
    } else {
      if (tempPatient) {
        var tempObj = {
          iqama_id_no: watch('iqama_id_no') || '',
          name: watch('name') || '',
          phone: watch('phone') || '',
          country_id: watch('country_id')?.value || '',
          visit_type: data?.visit_type || '',
          appointment_status: data?.appointment_status?.id || '',
          appointment_date: moment(data?.date).format('DD-MM-YYYY') || '',
          start_time: fTime24(data?.start_time) || '',
          duration: data?.duration || '',
          end_time: fTime24(data?.end_time) || '',
          service_type: data?.service_type?.id || '',
          appointment_type: data?.appointment_type?.id || '',
          staff_id: data?.staff_id?.id || '',
          specialty_id: data?.speciality_id?.id || '',
          sub_specialty_id: subSpValue,
          comment: '',
          appointment_unique_id: '',
          patient_confirmed: data?.patient_confirmed || false,
          telehealth_status:
            data?.staff_id?.allow_tele_health_appointment === 1 ? data?.telehealth_status : 'In Person',
        };

        dispatch(CreateTempAppt(tempObj))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              setValue('comment', '');
              if (watch('staff_id')?.allow_multiple_appointments === 0) {
                dispatch(handleAptBlockList({ type: 'add', newAptObj: data?.data }));
              }
              if (date1.isSame(date2, 'day') || viewType === 'week') {
                dispatch(handleAptList({ type: 'addUpdate', newAptObj: data?.data }));
              }
              // handleClose();
            }
          });
      } else {
        const cbody = {
          ...body.apptObj,
          business_unit_id: buObj?.id,
          waiting_appt_id: waitingReqData?.id || '',
        };
        dispatch(CreateAppt(cbody))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              setValue('comment', '');
              dispatch(ViewSingleAppt(data?.data?.id));

              if (watch('staff_id')?.allow_multiple_appointments === 0) {
                dispatch(handleAptBlockList({ type: 'add', newAptObj: data?.data }));
              }
              if (date1.isSame(date2, 'day') || viewType === 'week') {
                dispatch(handleAptList({ type: 'addUpdate', newAptObj: data?.data }));
              }
              // handleClose();
              // if (window.location.origin === 'https://earthy.tabebek.com') {
              //   const apptData = data?.data;
              //   const body = {
              //     phone: data?.data?.patient_information?.phone,
              //     respioObj: {
              //       channelId: 175566,
              //       message: {
              //         type: 'whatsapp_template',
              //         template: {
              //           id: 43305471,
              //           name: 'confirmation_en',
              //           components: [
              //             {
              //               type: 'header',
              //               format: 'location',
              //               parameters: [
              //                 {
              //                   type: 'location',
              //                   location: {
              //                     name: buObj?.name,
              //                     address: 'Riyadh, Saudi arabia',
              //                     latitude: '24.75786646133495',
              //                     longitude: '46.7188503110314',
              //                   },
              //                 },
              //               ],
              //             },
              //             {
              //               type: 'body',
              //               text: 'Welcome to Earthy Center 🌿\n\nYour appointment for {{1}}  with Dr. {{2}} on {{3}} in {{4}} branch. \n\nHave A Good Day!',
              //               parameters: [
              //                 {
              //                   type: 'text',
              //                   text: apptData?.speciality_information?.speciality_name,
              //                 },
              //                 {
              //                   type: 'text',
              //                   text: apptData?.staff_id?.name,
              //                 },
              //                 {
              //                   type: 'text',
              //                   text: `${moment(apptData?.appointment_date).format('DD-MM-YYYY')} at ${fTimeString(apptData?.start_time)}`,
              //                 },
              //                 {
              //                   type: 'text',
              //                   text: buObj?.name,
              //                 },
              //               ],
              //             },
              //           ],
              //           bundle: {},
              //           channelId: 175566,
              //           botId: 184285,
              //           languageCode: 'en',
              //           namespace: null,
              //           category: 'UTILITY',
              //           status: 'approved',
              //           statusDetail: null,
              //           templateId: '513623157714958',
              //           label: null,
              //           qualityScore: 'UNKNOWN',
              //         },
              //       },
              //     },
              //   };
              //   dispatch(SendRespndioApptMsg(body));
              // }
            }
          });
      }
    }
  };

  const handleClose = () => {
    dispatch(handleAptFrom(''));
    dispatch(
      handleApptData({
        check: 'reset',
      })
    );
    dispatch(setApptModal(false));
  };

  const handleApptStatus = (newValue) => {
    if (newValue?.is_reschedule && singleApptData?.id) {
      if (singleApptData?.id) dispatch(ViewApptInReSchdle(singleApptData?.id));
      dispatch(handleIsReschModal(true));
    } else {
      setValue('appointment_status', newValue);
    }
  };

  const handleViewPrvAppt = () => {
    dispatch(setApptModal(true));
    dispatch(
      handleCalSlot({
        check: 'event',
        sObj: prvApptObj,
      })
    );
    updateApptApi(prvApptObj?.id);
  };

  const handleViewNxtAppt = () => {
    dispatch(setApptModal(true));
    dispatch(
      handleCalSlot({
        check: 'event',
        sObj: nxtApptObj,
      })
    );
    updateApptApi(prvApptObj?.id);
  };

  const pAdvance = watch('patient_id')?.advance_amount;
  const pDue = watch('patient_id')?.due_amount;
  const prvApptObj = singleApptData?.next_previous_appointment?.previous_appt || null;
  const nxtApptObj = singleApptData?.next_previous_appointment?.next_appt || null;

  const matchedStaff = apptStaffList?.find((staff) => staff?.id === watch('staff_id')?.id);
  const showTeleHealthField = matchedStaff?.allow_tele_health_appointment === 1;

  return (
    <>
      <Box sx={detailStyle} component="form" noValidate onSubmit={handleSubmit(handleAppointment)}>
        <Box className="section1">
          <Grid container spacing={2}>
            <Grid item xs={12} md={8}>
              <ApptPatientSearch
                tempPatient={tempPatient}
                control={control}
                setValue={setValue}
                watch={watch}
                isapptEdit={viewOnly}
              />
            </Grid>
            <Grid item xs={12} md={4} sx={apptPatientStyle}>
              {watch('patient_id')?.id ? (
                <HtmlTooltip
                  title={
                    <Typography color="inherit" variant="caption">
                      {t('Update Patient')}
                    </Typography>
                  }
                >
                  <IconButton
                    sx={addPatientStyle}
                    size="small"
                    onClick={() => window.open(`/patient/update/${watch('patient_id')?.id}`, '_blank')}
                  >
                    <CreateIcon />
                  </IconButton>
                </HtmlTooltip>
              ) : (
                <HtmlTooltip
                  title={
                    <Typography color="inherit" variant="caption">
                      {t('Create Temporary Patient')}
                    </Typography>
                  }
                >
                  <IconButton sx={addPatientStyle} onClick={() => setTempPatient(!tempPatient)}>
                    <AddIcon />
                  </IconButton>
                </HtmlTooltip>
              )}
              <Box className="pType">
                <MuiAutoComplete
                  name="patient_type"
                  label={t('Bill Type')}
                  disableClearable={true}
                  isRequired={true}
                  disabled={singleApptData?.id}
                  list={pTypeList}
                  isOptionEqualToValue={(option, value) => option === value}
                  getOptionLabel={(option) => option}
                  changehandler={(newValue) => handleTypeOfPatient(newValue)}
                  control={control}
                  rules={{
                    required: true,
                  }}
                />
              </Box>
            </Grid>
            {tempPatient && <ApptTempPatientFields control={control} setValue={setValue} watch={watch} />}
            <Grid item xs={12} md={4}>
              <MuiAutoComplete
                name="staff_id"
                label={t('practitioner')}
                disableClearable={true}
                isRequired={true}
                disabled={viewOnly}
                list={apptStaffList}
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
                list={apptSpList}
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
                list={apptTypeList}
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
                disabled={viewOnly || !appointment_status?.edit}
                getOptionDisabled={(option) => {
                  if (filteredStatusArray?.length === 0) {
                    return true;
                  }
                  return (
                    !filteredStatusArray.some((status) => status.id === option.id) ||
                    (option?.is_reschedule && singleApptData?.id)
                  );
                }}
                isOptionEqualToValue={(option, value) => option?.id === value?.id}
                list={apptStatusList}
                getOptionLabel={(option) => option?.name || ''}
                changehandler={(newValue) => handleApptStatus(newValue)}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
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
            </Grid>
            <Grid item xs={12} md={4} display="none">
              <MuiTextField
                name="resource"
                label={t('resource')}
                disabled={viewOnly}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <MuiAutoComplete
                name="service_type"
                label={t('service_type')}
                isRequired={true}
                disableClearable={true}
                disabled={viewOnly}
                list={apptServiceTypeList}
                isOptionEqualToValue={(option, value) => option?.id === value?.id}
                getOptionLabel={(option) => option?.name || ''}
                getOptionDisabled={(option) => {
                  if (filteredServiceArray?.length === 0) {
                    return true;
                  }
                  return !filteredServiceArray.some((status) => status.id === option.id);
                }}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            {showTeleHealthField && (
              <Grid item xs={12} md={4}>
                <MuiAutoComplete
                  name="telehealth_status"
                  label={'Tele-Health'}
                  disabled={viewOnly}
                  disableClearable={true}
                  placeholder="Choose"
                  isOptionEqualToValue={(option, value) => option === value}
                  list={teleHealthList}
                  getOptionLabel={(option) => option}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
            )}
            {(!singleApptData || singleApptData?.notes?.length === 0) && appointment_notes?.view && (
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
            )}
          </Grid>
          {singleApptData && singleApptData?.notes && appointment_notes?.view && singleApptData?.notes?.length > 0 && (
            <EditNotesTable />
          )}
        </Box>
        <Divider orientation="vertical" variant="middle" flexItem className="ddStyle" />
        <Box className="section2">
          <Grid container spacing={2}>
            <Grid item xs={12}>
              {watch('patient_id')?.id && (
                <>
                  {patient_due_balance?.view && (
                    <Box sx={apptPatientStyle}>
                      <Typography className="balanceText">{t('Debit')}:</Typography>
                      <Typography className="balanceText">
                        <span
                          style={{
                            color: 'red',
                          }}
                        >{`(${fNumber(pDue)})`}</span>
                      </Typography>
                    </Box>
                  )}
                  {patient_advance_balance?.view && (
                    <Box sx={apptPatientStyle}>
                      <Typography className="balanceText">{t('Credit')}:</Typography>
                      <Typography className="balanceText">
                        <span
                          style={{
                            color: 'green',
                          }}
                        >
                          {fNumber(pAdvance)}
                        </span>
                      </Typography>
                    </Box>
                  )}
                </>
              )}
              <MuiCheckBox
                name="allow_sms"
                label={t('send_sms')}
                disabled={viewOnly}
                control={control}
                rules={{
                  required: false,
                }}
              />
              <MuiCheckBox
                name="send_whatsapp"
                label={t('send_whatsapp')}
                disabled={false}
                control={control}
                rules={{
                  required: false,
                }}
              />
              <MuiCheckBox
                name="call"
                label={t('Call')}
                disabled={true}
                control={control}
                rules={{
                  required: false,
                }}
              />
              <MuiCheckBox
                name="send_email"
                label={t('send_email')}
                disabled={viewOnly}
                control={control}
                rules={{
                  required: false,
                }}
              />
              <MuiCheckBox
                name="patient_confirmed"
                label={t('patient_confirmed')}
                disabled={viewOnly}
                control={control}
                rules={{
                  required: false,
                }}
              />
              {watch('visit_type') !== 'Followup' && (
                <MuiCheckBox
                  name="charge_consultation"
                  label={t('charge_consultation')}
                  changehandler={(e) => handleChargeConsultation(e.target.checked)}
                  disabled={viewOnly || singleApptData?.patient_file_type === 'Temporary'}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              )}
              <MuiCheckBox
                name="repeat_appt"
                label={t('repeate_this_Appt')}
                disabled={isRepeatAppt?.id || viewOnly}
                // changehandler={(e) => handleChargeConsultation(e.target.checked)}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
          </Grid>
        </Box>
        {watch('repeat_appt') && <RecurringAppt control={control} watch={watch} />}
        <Box className="footerBtnStyle">
          {singleApptData?.id && !viewOnly && (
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
          )}
          {!viewOnly && (
            <Button
              variant="outlined"
              disabled={btnLoading}
              type="submit"
              sx={{
                width: '6rem',
                height: '2.2rem',
                marginLeft: '12px',
              }}
            >
              {t('save')}
            </Button>
          )}
        </Box>
      </Box>
      <Box mb={2} sx={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
        {nxtApptObj && (
          <Box sx={prvNxtApptStyle}>
            <Typography className="txt1Style">{t('Upcomoing Appointment')}:</Typography>
            <Typography
              className="txt2Style"
            //  onClick={() => handleViewNxtAppt()}
            >
              {`Appt - ${nxtApptObj?.appointment_id || ''} with ${nxtApptObj?.staff_information?.name || ''} at ${nxtApptObj?.appointment_date ? moment(nxtApptObj?.appointment_date).format('DD-MM-YYYY') : ''} ${fTimeString(nxtApptObj?.start_time)}, `}
              <span style={{ color: nxtApptObj?.appt_status_information?.colour || 'black', fontWeight: '500' }}>
                {nxtApptObj?.appt_status_information?.name || ''}
              </span>
              {`.`}
            </Typography>
          </Box>
        )}
        {prvApptObj && (
          <Box sx={prvNxtApptStyle}>
            <Typography className="txt1Style">{t('Previous Appointment')}:</Typography>
            <Typography
              className="txt2Style"
            //  onClick={() => handleViewPrvAppt()}
            >
              {`Appt - ${prvApptObj?.appointment_id || ''} with ${prvApptObj?.staff_information?.name || ''} at ${prvApptObj?.appointment_date ? moment(prvApptObj?.appointment_date).format('DD-MM-YYYY') : ''} ${fTimeString(prvApptObj?.start_time)}, `}
              <span style={{ color: prvApptObj?.appt_status_information?.colour || 'black', fontWeight: '500' }}>
                {prvApptObj?.appt_status_information?.name || ''}
              </span>
              {`.`}
            </Typography>
          </Box>
        )}
      </Box>
      {/* <NxtPrevAppts /> */}

      {isCancelAppt && <CancelApptModal open={isCancelAppt} close={() => setCancelAppt(false)} />}
      {isPatientAvailable && (
        <PatientAvailabilityModal open={isPatientAvailable} close={() => setPatientAvailable(false)} />
      )}
    </>
  );
};

export default ApptDetails;

const pTypeList = ['Cash', 'Insurance', , 'Credit'];

const visitTypeList = ['Standard', 'Followup'];

const teleHealthList = ['In Person', 'Audio', 'Video'];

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
      sm: '100%',
      md: '76%',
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
      sm: '100%',
      md: '19%',
    },
    '.MuiFormControlLabel-root': {
      marginRight: '0px',
      width: '100%',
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

export const prvNxtApptStyle = {
  width: 'fit-content',
  '.txt1Style': {
    fontSize: '13px',
    fontWeight: '500',
  },
  '.txt2Style': {
    fontSize: '12px',
    color: '#000',
    textDecoration: 'none',
    cursor: 'pointer',
    '&:hover': {
      color: ' #fe506a !important',
      // fontWeight: '500',
      cursor: 'pointer',
    },
  },
};

const addPatientStyle = {
  marginRight: '5px',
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
