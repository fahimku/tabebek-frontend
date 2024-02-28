import React, { useEffect, useState } from 'react';
import { Grid } from '@mui/material';
import { t } from 'i18next';
import MuiTextField from 'src/components/form/MuiTextField';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { GetClinicalMedicalhistory } from 'src/features/clinical/config/ClinicalApi';
import MedicalHistorySkeleton from '../../in-patient-treatment/skeletons/MedicalHistorySkeleton';

const MedicalHistoryView = ({ apptId }) => {
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const aptId = pathname?.split('/')[3];
  const { medicalHistory } = useSelector((state) => state.ClinicalSlice);

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    dispatch(GetClinicalMedicalhistory(apptId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setLoading(false);
        }
      });
  }, []);

  const mainContent = (
    <Grid container spacing={2} marginBottom={2}>
      <Grid item xs={12} md={6}>
        <MuiTextField
          label={t('Past Medical History')}
          multiline={true}
          disabled={true}
          rows={3}
          inputValue={medicalHistory?.past_medical_history}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <MuiTextField
          label={t('Past Surgical History')}
          multiline={true}
          disabled={true}
          rows={3}
          inputValue={medicalHistory?.past_surgical_history}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <MuiTextField
          label={t('Past Birth History')}
          multiline={true}
          disabled={true}
          rows={3}
          inputValue={medicalHistory?.birth_history}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <MuiTextField
          label={t('Past Vaccination History')}
          multiline={true}
          disabled={true}
          rows={3}
          inputValue={medicalHistory?.vaccination_history}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <MuiTextField
          label={t('Past Dental History')}
          multiline={true}
          disabled={true}
          rows={3}
          inputValue={medicalHistory?.past_dental_history}
        />
      </Grid>
    </Grid>
  );

  return mainContent;
  // loading ? <MedicalHistorySkeleton /> :
};

export default MedicalHistoryView;
