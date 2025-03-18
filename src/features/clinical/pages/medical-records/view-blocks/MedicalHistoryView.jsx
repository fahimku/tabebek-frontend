import React, { useEffect, useState, useRef } from 'react';
import { Grid, Typography } from '@mui/material';
import { t } from 'i18next';
import MuiTextField from 'src/components/form/MuiTextField';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { GetClinicalMedicalhistory } from 'src/features/clinical/config/ClinicalApi';
import ReactQuill from 'react-quill';
import styled from "styled-components";

const MedicalHistoryView = ({ apptId }) => {
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const aptId = pathname?.split('/')[3];
  const { medicalHistory } = useSelector((state) => state.ClinicalSlice);
  const reactQuillRef = useRef(null);

  console.log(medicalHistory,"medicalHistory");
  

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
        {/* <MuiTextField
          label={t('Past Medical History')}
          multiline={true}
          disabled={true}
          rows={3}
          inputValue={medicalHistory?.past_medical_history}
        /> */}
        <Typography style={{ color: '#4fb6bb', fontWeight: '500', fontSize: "14px" }}>{t('Past Medical History')}:</Typography>
        <StyledQuillWrapper>
          <ReactQuill
            ref={reactQuillRef} // Correctly passing ref
            style={{ width: "100%" }}
            id={`past_medical_history`}
            value={medicalHistory?.past_medical_history}
            readOnly={true}
            modules={{ toolbar: false }} 
            sx={{
              direction: "ltr",
            }}
          />
        </StyledQuillWrapper>
      </Grid>
      <Grid item xs={12} md={6}>
        {/* <MuiTextField
          label={t('Past Surgical History')}
          multiline={true}
          disabled={true}
          rows={3}
          inputValue={medicalHistory?.past_surgical_history}
        /> */}
        <Typography style={{ color: '#4fb6bb', fontWeight: '500', fontSize: "14px" }}>{t('Past Surgical History')}:</Typography>
        <StyledQuillWrapper>
          <ReactQuill
            ref={reactQuillRef} // Correctly passing ref
            style={{ width: "100%" }}
            id={`past_surgical_history`}
            value={medicalHistory?.past_surgical_history}
            readOnly={true}
            modules={{ toolbar: false }} 
            sx={{
              direction: "ltr",
            }}
          />
        </StyledQuillWrapper>
      </Grid>
      <Grid item xs={12} md={6}>
        {/* <MuiTextField
          label={t('Past Birth History')}
          multiline={true}
          disabled={true}
          rows={3}
          inputValue={medicalHistory?.birth_history}
        /> */}
        <Typography style={{ color: '#4fb6bb', fontWeight: '500', fontSize: "14px" }}>{t('Past Birth History')}:</Typography>
        <StyledQuillWrapper>
          <ReactQuill
            ref={reactQuillRef} // Correctly passing ref
            style={{ width: "100%" }}
            id={`birth_history`}
            value={medicalHistory?.birth_history}
            readOnly={true}
            modules={{ toolbar: false }} 
            sx={{
              direction: "ltr",
            }}
          />
        </StyledQuillWrapper>
      </Grid>
      <Grid item xs={12} md={6}>
        {/* <MuiTextField
          label={t('Past Vaccination History')}
          multiline={true}
          disabled={true}
          rows={3}
          inputValue={medicalHistory?.vaccination_history}
        /> */}
        <Typography style={{ color: '#4fb6bb', fontWeight: '500', fontSize: "14px" }}>{t('Past Vaccination History')}:</Typography>
        <StyledQuillWrapper>
          <ReactQuill
            ref={reactQuillRef} // Correctly passing ref
            style={{ width: "100%" }}
            id={`vaccination_history`}
            value={medicalHistory?.vaccination_history}
            readOnly={true}
            modules={{ toolbar: false }} 
            sx={{
              direction: "ltr",
            }}
          />
        </StyledQuillWrapper>
      </Grid>
      <Grid item xs={12} md={6}>
        {/* <MuiTextField
          label={t('Past Dental History')}
          multiline={true}
          disabled={true}
          rows={3}
          inputValue={medicalHistory?.past_dental_history}
        /> */}
        <Typography style={{ color: '#4fb6bb', fontWeight: '500', fontSize: "14px" }}>{t('Past Dental History')}:</Typography>
        <StyledQuillWrapper>
          <ReactQuill
            ref={reactQuillRef} // Correctly passing ref
            style={{ width: "100%" }}
            id={`past_dental_history`}
            value={medicalHistory?.past_dental_history}
            readOnly={true}
            modules={{ toolbar: false }} 
            sx={{
              direction: "ltr",
            }}
          />
        </StyledQuillWrapper>
      </Grid>
    </Grid>
  );

  return mainContent;
};

export default MedicalHistoryView;

const StyledQuillWrapper = styled.div`
  .ql-toolbar {
    background-color: #F4F6F8 !important;
    padding-top: 2px;
    padding-bottom: 2px;
    border-bottom: none;
    border-top-left-radius: 5px;
    border-top-right-radius: 5px;
  }
    .quill {
    transition: box-shadow 0.3s ease;
    border: 1px solid #ccc;
    border-radius: 5px;
    }
    .ql-container.ql-snow {
    border-bottom-left-radius: 5px;
    border-bottom-right-radius: 5px;
    
    }

    & .quill:focus-within {
    box-shadow: 0 0 0 2px rgba(79, 182, 187, 0.5);
    border-color: #4fb6bb;
  }

`;