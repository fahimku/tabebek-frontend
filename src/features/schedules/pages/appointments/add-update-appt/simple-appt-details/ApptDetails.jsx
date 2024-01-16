import { Grid, IconButton, MenuItem, Typography } from '@mui/material';
import { t } from 'i18next';
import React from 'react';
import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiTextField from 'src/components/form/MuiTextField';
import { PatientSection } from 'src/features/schedules/styles';
import AddIcon from '@mui/icons-material/Add';
import { fNumber } from 'src/utils/formatNumber';
import MuiSelect from 'src/components/form/MuiSelect';
import { getToday } from 'src/constants/helper';
import CreateIcon from '@mui/icons-material/Create';

const ApptDetails = () => {
  const dispatch = useDispatch();
  // const { documentsList } = useSelector((state) => state.SharedSlice);
  const { handleSubmit, control, reset, setValue, watch } = useForm({
    defaultValues: {
      appt_id: '',
      date: getToday(),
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
      duration: '',
      end_time: '',
      resource: '',
      service_type: '',
      consent_form: '',
      reminder_profile: '',
      comment: '',
    },
  });

  const singleAppointment = null;
  const appointmentData = null;

  let plusButton;
  if (singleAppointment?.id) {
    plusButton = <></>;
  } else {
    plusButton = (
      <IconButton
        className="addPatient"
        // onClick={() => {
        //   dispatch(TempRandomMrn('tem_patient_mrn'));
        //   setIsTempPatient(true);
        // }}
      >
        <AddIcon />
      </IconButton>
    );
  }

  return (
    <>
      <Grid container spacing={2} marginTop>
        <Grid item xs={12} md={2}>
          <MuiTextField
            name="appt_id"
            label={t('Id')}
            disabled={true}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={2}>
          <MuiDatePicker
            name="date"
            label={t('date')}
            // ispast={singleAppointment?.id ? false : true}
            inputFormat="dd-MM-yyyy"
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiAutoComplete
            name="speciality_id"
            label={t('Speciality')}
            list={[1, 2, 3]}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option?.english_name || ''}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiAutoComplete
            name="sub_speciality_id"
            label={t('Sub Speciality')}
            list={[1, 2, 3]}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option?.english_name || ''}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={8}>
          <MuiTextField
            name="patient_name"
            label={t('patient_name')}
            //   inputValue={appointmentData?.patient_id?.name}
            disabled={true}
            control={control}
            rules={{
              required: false,
            }}
          />
          {/* {singleAppointment?.id ? (
          ) : (
            <SearchAptPatient consultationService={consultationService} />
          )} */}
        </Grid>
        <PatientSection item xs={12} md={4}>
          {plusButton}
          <IconButton
            className="addPatient"
            onClick={() => {
              if (appointmentData?.patient_id?.id) {
                window.open(`/patient/update/${appointmentData?.patient_id?.id}`, '_blank');
              } else {
                toast.warn('please select patient first');
              }
            }}
          >
            <CreateIcon />
          </IconButton>
          <Typography className="balanceText">
            advance balance:
            <br />
            patient due balance:
          </Typography>
          <Typography className="balanceText">
            <span className="value1">{fNumber(appointmentData?.patient_id?.advance_balance)}</span>
            <br />
            <span className="value2">{fNumber(appointmentData?.patient_id?.due_balance)}</span>
          </Typography>
        </PatientSection>
        <Grid item xs={12} md={4}>
          <MuiTextField
            name="patient_mrn"
            label={t('patient_mrn')}
            inputValue={appointmentData?.patient_id?.patient_mrn}
            disabled={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiSelect
            name="patient_type"
            label={t('patient_type')}
            //   defaultValue={appointmentData?.patient_id?.bill_type}
            //   value={appointmentData.patient_type}
            //   changeHandler={(newValue) => handleTypeOfPatient(newValue)}
            control={control}
            rules={{
              required: false,
            }}
          >
            {['Cash'].map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiSelect
            name="visit_type"
            label={t('visit_type')}
            // value={appointmentData.visit_type}
            // changeHandler={(newValue) => handleVisitType(newValue)}
          >
            {[]?.map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiAutoComplete
            name="staff_id"
            label={t('practitioner')}
            disableClearable={true}
            list={[]}
            getOptionLabel={(option) => option?.name || ''}
            // inputValue={doctor || appointmentData?.staff_id?.name}
            // onInputChange={(newValue) => setDoctor(newValue)}
            // value={appointmentData?.staff_id}
            // changehandler={(newValue) => handlePractitioner(newValue)}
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
            placeholder="select appointment type"
            list={[]}
            getOptionLabel={(option) => option}
            // inputValue={aptType || appointmentData?.appointment_type}
            // onInputChange={(newValue) => setAptType(newValue)}
            // value={appointmentData?.appointment_type}
            // changehandler={(newValue) =>
            //   dispatch(
            //     handleAppointmentData({
            //       check: 'aptType',
            //       value: newValue,
            //     })
            //   )
            // }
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
            // disabled={appointment?.appointment_status?.add}
            disableClearable={true}
            // defaultValue={appointmentStatusList[0]}
            list={[]}
            getOptionLabel={(option) => option}
            // inputValue={aptStatus || appointmentData?.appointment_status}
            // onInputChange={(newValue) => setAptStatus(newValue)}
            // value={appointmentData?.appointment_status}
            // changehandler={(newValue) =>
            //   dispatch(
            //     handleAppointmentData({
            //       check: 'aptStatus',
            //       value: newValue,
            //     })
            //   )
            // }
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiAutoComplete
            name="start_time"
            label={t('Start Time')}
            disableClearable={true}
            // loading={startTimeLoading}
            list={[]}
            isOptionEqualToValue={(option, value) => option?.start_time === value?.start_time}
            getOptionLabel={(option) => option?.start_time}
            getOptionDisabled={(option) => !option?.status}
            // inputValue={startTime || ''}
            // onInputChange={(newValue) => setStartTime(newValue)}
            // value={appointmentData?.start_time || null}
            // changehandler={(newValue) => handleStartTime(newValue)}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiAutoComplete
            name="duration"
            label={t('duration')}
            disableClearable={true}
            list={[]}
            isOptionEqualToValue={(option, value) => option === value}
            getOptionLabel={(option) => option || ''}
            // inputValue={staffDuration || appointmentData?.duration}
            // onInputChange={(newValue) => setStaffDuration(newValue)}
            // value={appointmentData?.duration}
            // changehandler={(newValue) => {
            //   dispatch(
            //     handleAppointmentData({
            //       check: 'duration',
            //       value: newValue,
            //     })
            //   );
            // }}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiTextField
            name="end_time"
            label={t('End Time')}
            inputValue={appointmentData?.end_time?.slice(0, 5)}
            disabled={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4} display="none">
          <MuiTextField
            name="resource"
            label={t('resource')}
            // inputValue={appointmentData?.resource}
            // changehandler={(newValue) =>
            //   dispatch(
            //     handleAppointmentData({
            //       check: 'resource',
            //       value: newValue,
            //     })
            //   )
            // }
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
            disableClearable={true}
            list={[]}
            isOptionEqualToValue={(option, value) => option === value}
            getOptionLabel={(option) => option || ''}
            // inputValue={staffDuration || appointmentData?.duration}
            // onInputChange={(newValue) => setStaffDuration(newValue)}
            // value={appointmentData?.duration}
            // changehandler={(newValue) => {
            //   dispatch(
            //     handleAppointmentData({
            //       check: 'duration',
            //       value: newValue,
            //     })
            //   );
            // }}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiTextField
            name="consent_form"
            label={t('consent_form')}
            // inputValue={appointmentData?.consent_form}
            // changehandler={(newValue) =>
            //   dispatch(
            //     handleAppointmentData({
            //       check: 'consentForm',
            //       value: newValue,
            //     })
            //   )
            // }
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
            // inputValue={appointmentData?.reminder_profile}
            // changehandler={(newValue) =>
            //   dispatch(
            //     handleAppointmentData({
            //       check: 'reminderProfile',
            //       value: newValue,
            //     })
            //   )
            // }
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} align="right">
          <MuiTextField
            name="comment"
            label={t('Notes')}
            multiline={true}
            rows={2}
            // inputValue={appointmentData?.comment}
            // changehandler={(newValue) =>
            //   dispatch(
            //     handleAppointmentData({
            //       check: 'comment',
            //       value: newValue,
            //     })
            //   )
            // }
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
      </Grid>
    </>
  );
};

export default ApptDetails;
