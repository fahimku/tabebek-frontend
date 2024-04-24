import { Box, Button, Divider, Grid, IconButton, MenuItem, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiTextField from 'src/components/form/MuiTextField';
import AddIcon from '@mui/icons-material/Add';
import { fNumber } from 'src/utils/formatNumber';
import CreateIcon from '@mui/icons-material/Create';
import { CreateAppt, GetApptId } from '../config/AddUpdateApptApi';
import moment from 'moment';
import ApptPatientSearch from './ApptPatientSearch';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import ApptTimePicker from './ApptTimePicker';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { handleApptStaff } from '../config/AddUpdateApptSlice';
import { fTime24 } from 'src/utils/formatTime';

const ApptDetails = () => {
  const dispatch = useDispatch();
  const newApptFetch = useRef(false);
  const { apptModalDetails, singleApptData, apptStaffList, apptSpList } = useSelector(
    (state) => state.AddUpdateApptSlice
  );
  const { apptFilterObj, calendarStaffList, SpListForPopUp } = useSelector((state) => state.ApptCalendarSlice);
  const { handleSubmit, control, reset, setValue, watch, getValues } = useForm({
    defaultValues: {
      appt_id: '',
      date: moment(new Date()),
      speciality_id: '',
      sub_speciality_id: '',
      patient_id: '',
      patient_name: '',
      patient_mrn: '',
      patient_type: '',
      visit_type: '',
      staff_id: '',
      appointment_type: '',
      appointment_status: '',
      start_time: '',
      duration: '15',
      end_time: '',
      resource: '',
      service_type: '',
      consent_form: '',
      reminder_profile: '',
      comment: '',
      allow_sms: false,
      send_email: false,
    },
  });

  const appointmentData = null;

  var availableBody = {
    start_time: fTime24(watch('start_time')),
    end_time: fTime24(watch('end_time')),
    appointment_id: singleApptData?.id || '',
    appointment_date: moment(new Date(watch('date'))).format('DD-MM-YYYY'),
    patient_id: watch('patient_id')?.id,
  };
  const isPatientavailed = () => {
    if (watch('date') && watch('start_time') && watch('patient_id')?.id) {
      // dispatch(PatientApptCheck(availableBody));
    }
  };

  useEffect(() => {
    if (singleApptData?.id && newApptFetch.current) return;
    else {
      newApptFetch.current = true;
      var findOne = SpListForPopUp?.find((i) => i?.id !== apptFilterObj?.sp_id);
      dispatch(
        handleApptStaff({
          check: 'list',
          dList: calendarStaffList,
          sList: SpListForPopUp,
        })
      );
      setValue('staff_id', apptFilterObj?.staff_id);
      setValue('speciality_id', findOne?.id ? findOne : SpListForPopUp[0]);
      setValue('patient_type', 'Cash');
      setValue('date', apptFilterObj?.appt_date);
      setValue('visit_type', 'Standard');
      setValue('appointment_type', 'New Appt');
      setValue('appointment_status', 'Scheduled');
      setValue('patient_id', apptFilterObj?.patient_id);

      setValue('start_time', apptModalDetails?.start_time);
      setValue('duration', apptModalDetails?.duration);
      setValue('end_time', apptModalDetails?.end_time);
    }
  }, [apptModalDetails]);

  const handleTypeOfPatient = (newValue) => {
    // insurance case
    // var current_date = new Date(watch('date')).getTime();
    // var exp_date = new Date(watch('patient_id')?.expiry_date).getTime();
    // if (current_date > exp_date && newValue === 'Insurance') {
    //   setValue('patient_type', 'Cash');
    //   toast.warn('Insurance expired.');
    // } else {
    //   setValue('patient_type', newValue);
    // }

    setValue('patient_type', newValue);
    // dispatch(
    //   handleBillPackageService({
    //     check: 'empty',
    //     item: consultationService,
    //   })
    // );

    // dispatch(
    //   handleAppointmentData({
    //     check: 'chargeConsultation',
    //     value: false,
    //   })
    // );
  };

  const handleApptDate = (newValue) => {
    availableBody.appointment_date = moment(newValue).format('DD-MM-YYYY');
    // isPatientavailed();

    // dispatch(
    //   GetCreateAptStaff({
    //     sub_speciality_id: appointmentData?.sub_specialty_id,
    //     appointment_date: moment(newValue).format('DD-MM-YYYY'),
    //   })
    // )
    //   .unwrap()
    //   .then(({ data }) => {
    //     if (data?.success) {
    //       setIsHoliday(false);
    //       const findOne = data?.data?.find((i) => i?.id === appointmentData.staff_id?.id);
    //       handlePractitioner(findOne || null);
    //     } else {
    //       setIsHoliday(true);
    //     }
    //   });
  };

  const handleStartTime = (newValue) => {
    setValue('start_time', newValue);
    var durationMinutes = watch('duration');
    var startTime = moment(newValue, 'h:mm A');
    var endTime = startTime.clone().add(durationMinutes, 'minutes');
    var endTimeStr = endTime.format('h:mm A');
    setValue('end_time', endTimeStr);
  };

  const handleDuration = (newValue) => {
    var startTime = moment(watch('start_time'), 'h:mm A');
    var endTime = startTime.clone().add(newValue, 'minutes');
    var endTimeStr = endTime.format('h:mm A');
    setValue('end_time', endTimeStr);
  };

  const handleAppointment = (data) => {
    // console.log(data);

    const body = {
      id: singleApptData?.id,
      appointmentObj: {
        appointment_id: '',
        patient_type: singleApptData?.visit_type || '',
        visit_type: singleApptData?.visit_type || '',
        appointment_status: singleApptData?.appointment_status || '',
        resource: singleApptData?.resource || '',
        appointment_date: singleApptData?.appointment_date || '',
        start_time: singleApptData?.start_time || '14:15',
        duration: singleApptData?.duration || '',
        end_time: singleApptData?.end_time || '14:30:00',
        service_type: singleApptData?.service_type || '',
        appointment_type: singleApptData?.appointment_type || '',
        consent_form: '',
        reminder_profile: '',
        staff_id: singleApptData?.staff_id?.id || '',
        specialty_id: singleApptData?.specialty_id || '',
        sub_specialty_id: singleApptData?.sub_specialty_id || '',
        patient_id: singleApptData?.patient_id || '',
        chief_complaints: [],
        diagnosis: [],
        invoice_information: {},
        comment: singleApptData?.comment || '',
        allow_sms: singleApptData?.allow_sms || '',
        visit_id: singleApptData?.visit_id || '',
        request_id: '',
        appointment_unique_id: '',
        consultation_billing: null,
        charge_consultation: false,
        patient_confirmed: false,
        billing: null,
        invoice_service: [],
        bulk_service: null,
        consent_form_service: [],
      },
    };
    // var apptDate = moment(new Date(appointmentData?.appointment_date)).format('YYYY-MM-DD');
    // var filterDate = moment(aptFilters?.date).format('YYYY-MM-DD');

    // const date1 = moment(apptDate);
    // const date2 = moment(filterDate);

    dispatch(CreateAppt(body.appointmentObj));
  };

  return (
    <>
      <Box sx={detailStyle} component="form" noValidate onSubmit={handleSubmit(handleAppointment)}>
        <Grid container spacing={2} className="section1">
          <Grid item xs={12} md={8}>
            <ApptPatientSearch control={control} setValue={setValue} watch={watch} />
          </Grid>
          <Grid item xs={12} md={4} sx={apptPatientStyle}>
            {watch('patient_id')?.id ? (
              <IconButton
                className="addPatient"
                onClick={() => window.open(`/patient/update/${watch('patient_id')?.id}`, '_blank')}
              >
                <CreateIcon />
              </IconButton>
            ) : (
              <IconButton className="addPatient" variant="contained">
                <AddIcon />
              </IconButton>
            )}
            <Box className="pType">
              <MuiAutoComplete
                name="patient_type"
                label={t('patient_type')}
                disableClearable={true}
                isRequired={true}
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
          <Grid item xs={12} md={4}>
            <MuiAutoComplete
              name="staff_id"
              label={t('practitioner')}
              disableClearable={true}
              isRequired={true}
              disabled={true}
              list={apptStaffList}
              getOptionLabel={(option) => option?.name || ''}
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiAutoComplete
              name="speciality_id"
              label={t('Speciality')}
              isRequired={true}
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
            <MuiDatePicker
              name="date"
              label={t('date')}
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
              disableClearable={true}
              placeholder="Choose"
              isOptionEqualToValue={(option, value) => option === value}
              list={appointmentTypeList}
              getOptionLabel={(option) => option}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiAutoComplete
              name="appointment_status"
              label={t('appointment_status')}
              disableClearable={true}
              isOptionEqualToValue={(option, value) => option === value}
              list={appointmentStatusList}
              getOptionLabel={(option) => option}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <ApptTimePicker timeValue={watch('start_time')} getValue={handleStartTime} />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiAutoComplete
              name="duration"
              label={t('duration')}
              isRequired={true}
              disableClearable={true}
              list={[15, 30, 45]}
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
            <MuiTextField
              name="end_time"
              label={t('To')}
              isRequired={true}
              disabled={true}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4} display="none">
            <MuiTextField
              name="resource"
              label={t('resource')}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiAutoComplete
              name="service_type"
              label={t('Service Type')}
              isRequired={true}
              disableClearable={true}
              list={serviceTypeList}
              isOptionEqualToValue={(option, value) => option === value}
              getOptionLabel={(option) => option || ''}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiTextField
              name="consent_form"
              label={t('consent_form')}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiTextField
              name="reminder_profile"
              label={t('reminder_profile')}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              name="comment"
              label={t('Notes')}
              multiline={true}
              rows={2}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
        </Grid>
        <Divider orientation="vertical" variant="middle" flexItem className="ddStyle" />
        <Grid container spacing={2} className="section2">
          <Grid item xs={12}>
            {watch('patient_id')?.id && (
              <Box sx={apptPatientStyle}>
                <Typography className="balanceText">Patient Balance:</Typography>
                <Typography className="balanceText">
                  <span
                    className={
                      !appointmentData?.patient_id?.pat_balamount?.debit
                        ? 'value1'
                        : !appointmentData?.patient_id?.pat_balamount?.credit
                          ? 'value2'
                          : ''
                    }
                  >
                    {appointmentData?.patient_id?.pat_balamount?.balance || 0}
                  </span>
                </Typography>
              </Box>
            )}
            <MuiCheckBox
              name="allow_sms"
              label={t('Send SMS')}
              control={control}
              rules={{
                required: false,
              }}
            />
            <MuiCheckBox
              name="send_email"
              label={t('Send E-mail')}
              control={control}
              rules={{
                required: false,
              }}
            />
            <MuiCheckBox
              name="charge_consultation"
              label={t('Consultation Charge')}
              control={control}
              rules={{
                required: false,
              }}
            />
            <MuiCheckBox
              name="patient_confirmed"
              label={t('Patient Confirmed')}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
        </Grid>
        <Grid item xs={12} className="footerBtnStyle">
          {singleApptData?.id && (
            <Button
              variant="outlined"
              color="error"
              type="button"
              height="2.2rem"
              // onClick={() => setShow1(true)}
            >
              Cancel
            </Button>
          )}
          <MuiSubmitBtn type="submit" width="6rem" height="2.2rem" text="Save" />
        </Grid>
      </Box>
    </>
  );
};

export default ApptDetails;

const pTypeList = ['Cash'];
// 'Insurance',, 'Credit'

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
      md: '78%',
    },
  },
  '.ddStyle': {
    mx: '1rem',
  },
  '.section2': {
    width: {
      sx: '100%',
      md: '20%',
    },
  },
  '.footerBtnStyle': {
    display: 'flex',
    justifyContent: 'flex-end',
    alignItems: 'end',
  },
};

export const apptPatientStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  '& .pType': {
    width: '78%',
  },
  '& .addPatient': {
    padding: '10px 10px',
    backgroundColor: (t) => t.palette.gray.lighter,
    color: (t) => t.palette.primary.main,
  },
  '& .balanceText': {
    fontSize: '14px',
    fontSize: '12px',
    textTransform: 'capitalize',
    '& .value1': {
      color: 'green',
    },
    '& .value2': {
      color: (t) => t.palette.btnColor.main,
    },
  },
};
