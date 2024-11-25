import React, { useEffect, useRef, useState } from 'react';
import { Grid } from '@mui/material';
import { t } from 'i18next';
import MuiTextField from 'src/components/form/MuiTextField';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { handleClinicalReset, handleMedicalHistory } from 'src/features/clinical/config/ClinicalSlice';
import { GetClinicalMedicalhistory } from 'src/features/clinical/config/ClinicalApi';
import MedicalHistorySkeleton from '../skeletons/MedicalHistorySkeleton';
import { object } from 'yup';
import { Button } from '@mui/material';

const HistoryAndExamination = ({ setIsDraft }) => {
  const dispatch = useDispatch();
  const dataFetchRef = useRef(false);
  const { pathname } = useLocation();
  const aptId = pathname?.split('/')[3];
  const { medicalHistory, SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);

  const [loading, setLoading] = useState(false);
  useEffect(() => {
    let stopApiCall = false;
    Object.keys(medicalHistory).map((key) => {
      if (medicalHistory[key]) {
        if (!stopApiCall) {
          stopApiCall = true;
        }
      }
    });
    if (stopApiCall) {
      return;
    }
    if (dataFetchRef.current) return;
    dataFetchRef.current = true;
    // dispatch(handleClinicalReset());
    setLoading(true);
    dispatch(GetClinicalMedicalhistory(aptId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setLoading(false);
        }
      });
  }, []);

  const handleChange = (newValue, name) => {
    setIsDraft(true);
    dispatch(
      handleMedicalHistory({
        newValue,
        name,
      })
    );
  };

  const disabledStatus = SingleAptClinicObj?.clinic_note_status === 'Finalize';
  const mainContent = (
    <Grid container spacing={2} marginTop={2}>
      <Grid item xs={12} display={'flex'}>
        {!1 && (
          <Button sx={{ ml: 'auto' }} size="small" variant="outlined">
            {t('copy_previous')}
          </Button>
        )}
      </Grid>
      <Grid item xs={12} md={6}>
        <MuiTextField
          disabled={disabledStatus}
          name="past_medical_history"
          label={t('Past Medical History')}
          multiline={true}
          rows={3}
          inputValue={medicalHistory?.past_medical_history}
          changehandler={(newValue) => {
            handleChange(newValue, 'past_medical_history');
          }}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <MuiTextField
          disabled={disabledStatus}
          name="past_surgical_history"
          label={t('Past Surgical History')}
          multiline={true}
          rows={3}
          inputValue={medicalHistory?.past_surgical_history}
          changehandler={(newValue) => {
            handleChange(newValue, 'past_surgical_history');
          }}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <MuiTextField
          disabled={disabledStatus}
          name="birth_history"
          label={t('Past Birth History')}
          multiline={true}
          rows={3}
          inputValue={medicalHistory?.birth_history}
          changehandler={(newValue) => {
            handleChange(newValue, 'birth_history');
          }}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <MuiTextField
          name="vaccination_history"
          label={t('Past Vaccination History')}
          multiline={true}
          disabled={disabledStatus}
          rows={3}
          inputValue={medicalHistory?.vaccination_history}
          changehandler={(newValue) => {
            handleChange(newValue, 'vaccination_history');
          }}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <MuiTextField
          name="past_dental_history"
          label={t('Past Dental History')}
          multiline={true}
          disabled={disabledStatus}
          rows={3}
          inputValue={medicalHistory?.past_dental_history}
          changehandler={(newValue) => {
            handleChange(newValue, 'past_dental_history');
          }}
        />
      </Grid>
    </Grid>
  );

  return loading ? <MedicalHistorySkeleton /> : mainContent;
};

export default HistoryAndExamination;
