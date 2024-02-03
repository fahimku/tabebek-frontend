import React, { useEffect, useRef, useState } from 'react';
import { Grid } from '@mui/material';
import { t } from 'i18next';
import MuiTextField from 'src/components/form/MuiTextField';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { handleSoapNote } from 'src/features/clinical/config/ClinicalSlice';
import { GetMdRptSoapNoteHistory } from 'src/features/clinical/config/ClinicalApi';

const SoapFormsView = ({ apptId }) => {
  const dispatch = useDispatch();
  const dataFetchRef = useRef();

  const [data, setData] = useState(null);

  useEffect(() => {
    if (dataFetchRef.current) return;
    dataFetchRef.current = true;

    dispatch(GetMdRptSoapNoteHistory(apptId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setData(data?.data);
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

  return (
    <Grid container spacing={2} marginTop={2}>
      <Grid item xs={12} md={6}>
        <MuiTextField
          disabled={true}
          name="subjective_soap"
          label={t('Subjective')}
          multiline={true}
          rows={3}
          inputValue={data?.subjective_soap?.title}
          changehandler={(newValue) => {
            handleChange(newValue, 'subjective_soap');
          }}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <MuiTextField
          disabled={true}
          name="objective_soap"
          label={t('Objective')}
          multiline={true}
          rows={3}
          inputValue={data?.objective_soap?.title}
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
          disabled={true}
          rows={3}
          inputValue={data?.assessment_soap?.title}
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
          disabled={true}
          inputValue={data?.plan_soap?.title}
          changehandler={(newValue) => {
            handleChange(newValue, 'plan_soap');
          }}
        />
      </Grid>
    </Grid>
  );
};

export default SoapFormsView;
