import React, { useEffect, useRef, useState } from 'react';
import { Box, Grid, Typography } from '@mui/material';
import { t } from 'i18next';
import MuiTextField from 'src/components/form/MuiTextField';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { handleClinicalReset, handleMedicalHistory } from 'src/features/clinical/config/ClinicalSlice';
import { GetClinicalMedicalhistory } from 'src/features/clinical/config/ClinicalApi';
import MedicalHistorySkeleton from '../skeletons/MedicalHistorySkeleton';
import { object } from 'yup';
import { Button } from '@mui/material';
import ReactQuill from 'react-quill';
import styled from "styled-components";

const HistoryAndExamination = ({ setIsDraft, disabledStatus }) => {
  const dispatch = useDispatch();
  const dataFetchRef = useRef(false);
  const { pathname } = useLocation();
  const aptId = pathname?.split('/')[3];
  const { medicalHistory, SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);
  const reactQuillRef = useRef(null);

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

  const modules = {
    toolbar: [
      [{ header: [1, 2, false] }], // Heading
      ["bold", "italic", "underline"], // Formatting
      [{ list: "ordered" }, { list: "bullet" }], // Lists
      [{ align: [] }], // Alignment (Left, Center, Right, Justify)
      ["image"],
      ["clean"], // Remove formatting
    ],
  };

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
        {/* <MuiTextField
          disabled={disabledStatus}
          name="past_medical_history"
          label={t('Past Medical History')}
          multiline={true}
          rows={5}
          inputValue={medicalHistory?.past_medical_history}
          changehandler={(newValue) => {
            handleChange(newValue, 'past_medical_history');
          }}
        /> */}
        <Typography style={{ color: '#4fb6bb', fontWeight: '500', fontSize: "14px" }}>{t('Past Medical History')}:</Typography>
        <StyledQuillWrapper>
          <ReactQuill
            name="past_medical_history"
            ref={reactQuillRef}
            style={{ width: "100%" }}
            id={`past_medical_history`}
            value={medicalHistory?.past_medical_history}
            onChange={(val) => {
              handleChange(val, 'past_medical_history');
            }}
            readOnly={disabledStatus}
            modules={modules}
            sx={{
              direction: "ltr",
            }}
          />
        </StyledQuillWrapper>
      </Grid>
      <Grid item xs={12} md={6}>
        {/* <MuiTextField
          disabled={disabledStatus}
          name="past_surgical_history"
          label={t('Past Surgical History')}
          multiline={true}
          rows={5}
          inputValue={medicalHistory?.past_surgical_history}
          changehandler={(newValue) => {
            handleChange(newValue, 'past_surgical_history');
          }}
        /> */}
        <Typography style={{ color: '#4fb6bb', fontWeight: '500', fontSize: "14px" }}>{t('Past Surgical History')}:</Typography>
        <StyledQuillWrapper>
          <ReactQuill
            name="past_surgical_history"
            ref={reactQuillRef}
            style={{ width: "100%" }}
            id={`past_surgical_history`}
            value={medicalHistory?.past_surgical_history}
            onChange={(val) => {
              handleChange(val, 'past_surgical_history');
            }}
            readOnly={disabledStatus}
            modules={modules}
            sx={{
              direction: "ltr",
            }}
          />
        </StyledQuillWrapper>
      </Grid>
      <Grid item xs={12} md={6}>
        {/* <MuiTextField
          disabled={disabledStatus}
          name="birth_history"
          label={t('Past Birth History')}
          multiline={true}
          rows={5}
          inputValue={medicalHistory?.birth_history}
          changehandler={(newValue) => {
            handleChange(newValue, 'birth_history');
          }}
        /> */}
        <Typography style={{ color: '#4fb6bb', fontWeight: '500', fontSize: "14px" }}>{t('Past Birth History')}:</Typography>
        <StyledQuillWrapper>
          <ReactQuill
            name="birth_history"
            ref={reactQuillRef}
            style={{ width: "100%" }}
            id={`birth_history`}
            value={medicalHistory?.birth_history}
            onChange={(val) => {
              handleChange(val, 'birth_history');
            }}
            readOnly={disabledStatus}
            modules={modules}
            sx={{
              direction: "ltr",
            }}
          />
        </StyledQuillWrapper>
      </Grid>
      <Grid item xs={12} md={6}>
        {/* <MuiTextField
          name="vaccination_history"
          label={t('Past Vaccination History')}
          multiline={true}
          disabled={disabledStatus}
          rows={5}
          inputValue={medicalHistory?.vaccination_history}
          changehandler={(newValue) => {
            handleChange(newValue, 'vaccination_history');
          }}
        /> */}
        <Typography style={{ color: '#4fb6bb', fontWeight: '500', fontSize: "14px" }}>{t('Past Vaccination History')}:</Typography>
        <StyledQuillWrapper>
          <ReactQuill
            name="vaccination_history"
            ref={reactQuillRef}
            style={{ width: "100%" }}
            id={`vaccination_history`}
            value={medicalHistory?.vaccination_history}
            onChange={(val) => {
              handleChange(val, 'vaccination_history');
            }}
            readOnly={disabledStatus}
            modules={modules}
            sx={{
              direction: "ltr",
            }}
          />
        </StyledQuillWrapper>
      </Grid>
      <Grid item xs={12} md={6}>
        {/* <MuiTextField
          name="past_dental_history"
          label={t('Past Dental History')}
          multiline={true}
          disabled={disabledStatus}
          rows={5}
          inputValue={medicalHistory?.past_dental_history}
          changehandler={(newValue) => {
            handleChange(newValue, 'past_dental_history');
          }}
        /> */}
        <Typography style={{ color: '#4fb6bb', fontWeight: '500', fontSize: "14px" }}>{t('Past Dental History')}:</Typography>
        <StyledQuillWrapper>
          <ReactQuill
            name="past_dental_history"
            ref={reactQuillRef}
            style={{ width: "100%" }}
            id={`past_dental_history`}
            value={medicalHistory?.past_dental_history}
            onChange={(val) => {
              handleChange(val, 'past_dental_history');
            }}
            readOnly={disabledStatus}
            modules={modules}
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

export default HistoryAndExamination;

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