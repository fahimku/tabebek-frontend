import React, { useEffect, useRef, useState } from 'react';
import { Grid } from '@mui/material';
import { t } from 'i18next';
import MuiTextField from 'src/components/form/MuiTextField';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { handleClinicalReset, handleSoapNote } from 'src/features/clinical/config/ClinicalSlice';
import { GetClinicalSoapNoteHistory } from 'src/features/clinical/config/ClinicalApi';
import MedicalHistorySkeleton from '../skeletons/MedicalHistorySkeleton';

const SoapForms = ({ setIsDraft }) => {
  const dispatch = useDispatch();
  const dataFetchRef = useRef();
  const { pathname } = useLocation();
  const aptId = pathname?.split('/')[3];
  const { soapNoteObj, SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);

  const [loading, setLoading] = useState(false);  

  useEffect(() => {
    if (dataFetchRef.current) return;
    dataFetchRef.current = true;
    // dispatch(handleClinicalReset());
    let stopApiCall = false;
    Object.keys(soapNoteObj).map((key) => {
      if (soapNoteObj[key]) {
        if (!stopApiCall) {
          stopApiCall = true;
        }
      }
    });
    if (stopApiCall) {
      return;
    }
    setLoading(true);
    dispatch(GetClinicalSoapNoteHistory(aptId))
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
      handleSoapNote({
        newValue,
        name,
      })
    );
  };
  const disabledStatus = SingleAptClinicObj?.clinic_note_status === 'Finalize';
  const mainContent = (
    <Grid container spacing={2} marginTop={2}>
      <Grid item xs={12} md={6}>
        <MuiTextField
          disabled={disabledStatus}
          name="subjective_soap"
          label={t('Subjective')}
          multiline={true}
          rows={3}
          inputValue={soapNoteObj?.subjective_soap}
          changehandler={(newValue) => {
            handleChange(newValue, 'subjective_soap');
          }}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <MuiTextField
          disabled={disabledStatus}
          name="objective_soap"
          label={t('Objective')}
          multiline={true}
          rows={3}
          inputValue={soapNoteObj?.objective_soap}
          changehandler={(newValue) => {
            handleChange(newValue, 'objective_soap');
          }}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <MuiTextField
          name="assessment_soap"
          label={t('Assessment')}
          multiline={true}
          disabled={disabledStatus}
          rows={3}
          inputValue={soapNoteObj?.assessment_soap}
          changehandler={(newValue) => {
            handleChange(newValue, 'assessment_soap');
          }}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <MuiTextField
          name="plan_soap"
          label={t('Plan')}
          multiline={true}
          rows={3}
          disabled={disabledStatus}
          inputValue={soapNoteObj?.plan_soap}
          changehandler={(newValue) => {
            handleChange(newValue, 'plan_soap');
          }}
        />
      </Grid>
    </Grid>
  );

  return loading ? <MedicalHistorySkeleton /> : mainContent;
};

export default SoapForms;
