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

const ApptDetails = () => {
  const dispatch = useDispatch();
  // const { documentsList } = useSelector((state) => state.SharedSlice);
  const { handleSubmit, control, reset, setValue, watch } = useForm({
    defaultValues: {
      appt_id: '',
      expiry_date: '',
      title: '',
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
      </Grid>
    </>
  );
};

export default ApptDetails;
