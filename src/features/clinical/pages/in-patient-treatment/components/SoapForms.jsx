import React, { useEffect, useRef, useState } from 'react';
import { Grid } from '@mui/material';
import { t } from 'i18next';
import MuiTextField from 'src/components/form/MuiTextField';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { handleClinicalReset, handleMedicalHistory } from 'src/features/clinical/config/ClinicalSlice';
import { GetClinicalMedicalhistory } from 'src/features/clinical/config/ClinicalApi';
import MedicalHistorySkeleton from '../skeletons/MedicalHistorySkeleton';

const SoapForms = ({ setIsDraft }) => {
  const dispatch = useDispatch();
  const dataFetchRef = useRef();
  const { pathname } = useLocation();
  const aptId = pathname?.split('/')[3];
  const { medicalHistory } = useSelector((state) => state.ClinicalSlice);

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (dataFetchRef.current) return;
    dataFetchRef.current = true;
    dispatch(handleClinicalReset());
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

  //   subjective_soap
  // objective_soap
  // assessment_soap
  // plan_soap

  const mainContent = (
    <Grid container spacing={2} marginTop={2}>
      <Grid item xs={12} md={6}>
        <MuiTextField
          name="subjective_soap"
          label={t('Subjective')}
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
          name="objective_soap"
          label={t('Objective')}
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
          name="assessment_soap"
          label={t('Assessment')}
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
          name="plan_soap"
          label={t('Plan')}
          multiline={true}
          rows={3}
          inputValue={medicalHistory?.vaccination_history}
          changehandler={(newValue) => {
            handleChange(newValue, 'vaccination_history');
          }}
        />
      </Grid>
    </Grid>
  );

  return loading ? <MedicalHistorySkeleton /> : mainContent;
};

export default SoapForms;
