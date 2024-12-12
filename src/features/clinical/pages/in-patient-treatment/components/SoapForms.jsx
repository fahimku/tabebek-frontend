import React, { useEffect, useRef, useState } from 'react';
import { Button, Grid } from '@mui/material';
import { t } from 'i18next';
import MuiTextField from 'src/components/form/MuiTextField';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { handleClinicalReset, handleSoapNote } from 'src/features/clinical/config/ClinicalSlice';
import { GetClinicalSoapNoteHistory, PreviousSoapHistory } from 'src/features/clinical/config/ClinicalApi';
import MedicalHistorySkeleton from '../skeletons/MedicalHistorySkeleton';
// import { SpeechToText } from 'src/components/speech-to-text';

const SoapForms = ({ setIsDraft }) => {
  const dispatch = useDispatch();
  const dataFetchRef = useRef();
  const { pathname } = useLocation();
  const aptId = pathname?.split('/')[3];
  const patientId = pathname?.split('/')[4];

  const { soapNoteObj, SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);
  console.log({ SingleAptClinicObj });

  const [loading, setLoading] = useState(false);
  const [sectionType, setSectionType] = useState('');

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

  const handleText = (text) => {
    handleChange(`${text}`, sectionType);
    // if (sectionType === 'subjective_soap') {
    //   handleChange(`${soapNoteObj?.subjective_soap} ${text}`, sectionType);
    // } else if (sectionType === 'objective_soap') {
    //   handleChange(`${soapNoteObj?.objective_soap} ${text}`, sectionType);
    // } else if (sectionType === 'assessment_soap') {
    //   handleChange(`${soapNoteObj?.assessment_soap} ${text}`, sectionType);
    // } else if (sectionType === 'plan_soap') {
    //   handleChange(`${soapNoteObj?.plan_soap} ${text}`, sectionType);
    // }
  };
  const copyPrevious = () => {
    setLoading(true);
    dispatch(
      PreviousSoapHistory({
        patient_id: patientId,
        staff_id: SingleAptClinicObj?.staff_id,
        sub_specialty_id: SingleAptClinicObj?.sub_specialty_id,
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          handleChange(data?.data?.objective_soap?.title || '', 'objective_soap');
          handleChange(data?.data?.plan_soap?.title || '', 'plan_soap');
          handleChange(data?.data?.assessment_soap?.title || '', 'assessment_soap');
          handleChange(data?.data?.subjective_soap?.title || '', 'subjective_soap');
        }
        setLoading(false);
      });
  };

  const disabledStatus = SingleAptClinicObj?.clinic_note_status === 'Finalize';
  const mainContent = (
    <Grid container spacing={2} marginTop={0}>
      {/* <Grid item xs={12} textAlign="right">
        <SpeechToText callBackValue={handleText} sectionType={sectionType} />

      </Grid> */}
      <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'flex-end' }}>
        <Button size="small" variant="outlined" onClick={copyPrevious}>
          {t('copy_previous')}
        </Button>
      </Grid>

      <Grid item xs={12} md={6}>
        <MuiTextField
          disabled={disabledStatus}
          name="subjective_soap"
          label={t('Subjective')}
          multiline={true}
          rows={5}
          inputValue={soapNoteObj?.subjective_soap}
          changehandler={(newValue) => {
            handleChange(newValue, 'subjective_soap');
          }}
          handleOnFocus={(e) => setSectionType('subjective_soap')}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <MuiTextField
          disabled={disabledStatus}
          name="objective_soap"
          label={t('Objective')}
          multiline={true}
          rows={5}
          inputValue={soapNoteObj?.objective_soap}
          changehandler={(newValue) => {
            handleChange(newValue, 'objective_soap');
          }}
          handleOnFocus={(e) => setSectionType('objective_soap')}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <MuiTextField
          name="assessment_soap"
          label={t('Assessment')}
          multiline={true}
          disabled={disabledStatus}
          rows={5}
          inputValue={soapNoteObj?.assessment_soap}
          changehandler={(newValue) => {
            handleChange(newValue, 'assessment_soap');
          }}
          handleOnFocus={(e) => setSectionType('assessment_soap')}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <MuiTextField
          name="plan_soap"
          label={t('Plan')}
          multiline={true}
          rows={5}
          disabled={disabledStatus}
          inputValue={soapNoteObj?.plan_soap}
          changehandler={(newValue) => {
            handleChange(newValue, 'plan_soap');
          }}
          handleOnFocus={(e) => setSectionType('plan_soap')}
        />
      </Grid>
    </Grid>
  );

  return loading ? <MedicalHistorySkeleton /> : mainContent;
};

export default SoapForms;
