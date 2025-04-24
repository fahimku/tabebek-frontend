import React, { useEffect, useRef, useState } from 'react';
import { Box, Grid, Typography, IconButton } from '@mui/material';
import { t } from 'i18next';
import MuiTextField from 'src/components/form/MuiTextField';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { handleClinicalReset, handleMedicalHistory } from 'src/features/clinical/config/ClinicalSlice';
import { GetClinicalMedicalhistory, PreviousMedicalHistory } from 'src/features/clinical/config/ClinicalApi';
import MedicalHistorySkeleton from '../skeletons/MedicalHistorySkeleton';
import { Button } from '@mui/material';
import ReactQuill from 'react-quill';
import styled from "styled-components";
import { Add, Cached } from '@mui/icons-material';
import AddPrevoiusSoapNote from './AddPrevoiusSoapNote';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import AddPrevoiusMedicalHistory from './AddPrevoiusMedicalHistory';

const HistoryAndExamination = ({ setIsDraft, disabledStatus }) => {
  const dispatch = useDispatch();
  const dataFetchRef = useRef(false);
  const { pathname } = useLocation();
  const aptId = pathname?.split('/')[3];
  const patientId = pathname?.split('/')[4];
  const { medicalHistory, SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);
  const reactQuillRef = useRef(null);

  const [loading, setLoading] = useState(false);
    const [addPreviousModal, setAddPreviousModal] = useState(false);
  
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

  const refresh = () => {
    handleChange("", 'chief_complaint_medical_history');
    handleChange("", 'diagnosis_medical_history');
    handleChange("", 'patient_history_medical_history');
    handleChange("", 'patient_illness_medical_history');
    handleChange("", 'physical_examination_medical_history');
    handleChange("", 'treatment_plan_medical_history');
  };

  const addPrevious = () => {
    setAddPreviousModal(true)
  };

  const handleClose = () => {
    setAddPreviousModal(false)
  };

  const copyPrevious = () => {
    setLoading(true);
    dispatch(
      PreviousMedicalHistory({
        patient_id: patientId,
        staff_id: SingleAptClinicObj?.staff_id,
        sub_specialty_id: SingleAptClinicObj?.sub_specialty_id,
        appointment_id: aptId,
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          handleChange(data?.data?.chief_complaint_medical_history?.title, 'chief_complaint_medical_history');
          handleChange(data?.data?.diagnosis_medical_history?.title, 'diagnosis_medical_history');
          handleChange(data?.data?.patient_history_medical_history?.title, 'patient_history_medical_history');
          handleChange(data?.data?.patient_illness_medical_history?.title, 'patient_illness_medical_history');
          handleChange(data?.data?.physical_examination_medical_history?.title, 'physical_examination_medical_history');
          handleChange(data?.data?.treatment_plan_medical_history?.title, 'treatment_plan_medical_history');
        }
        setLoading(false);
      });
  };

  const handleAdd = (row) => {
    row?.medical_history.forEach(item => {
      handleChange(item?.title || '', item?.keyword);
    });
    handleClose();
  };

  const mainContent = (
    <>
    <Grid container spacing={2} marginTop={2}>
      <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'flex-end' }}>
        {/* {!1 && (
          <Button sx={{ ml: 'auto' }} size="small" variant="outlined">
            {t('copy_previous')}
          </Button>
        )} */}
        <IconButton onClick={() => addPrevious()} sx={itemStyle}>
          <Add />
        </IconButton>
        <Button size="small" variant="outlined" onClick={copyPrevious}>
          {t('copy_previous')}
        </Button>
        <IconButton onClick={() => refresh()} sx={itemStyle}>
          <Cached />
        </IconButton>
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
        <Typography style={{ color: '#4fb6bb', fontWeight: '500', fontSize: "14px" }}>{t('Diagnosis')}:</Typography>
        <StyledQuillWrapper>
          <ReactQuill
            name="diagnosis_medical_history"
            ref={reactQuillRef}
            style={{ width: "100%" }}
            id={`diagnosis_medical_history`}
            value={medicalHistory?.diagnosis_medical_history}
            onChange={(val) => {
              handleChange(val, 'diagnosis_medical_history');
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
        <Typography style={{ color: '#4fb6bb', fontWeight: '500', fontSize: "14px" }}>{t('Chief complaint')}:</Typography>
        <StyledQuillWrapper>
          <ReactQuill
            name="chief_complaint_medical_history"
            ref={reactQuillRef}
            style={{ width: "100%" }}
            id={`chief_complaint_medical_history`}
            value={medicalHistory?.chief_complaint_medical_history}
            onChange={(val) => {
              handleChange(val, 'chief_complaint_medical_history');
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
        <Typography style={{ color: '#4fb6bb', fontWeight: '500', fontSize: "14px" }}>{t('Patient history')}:</Typography>
        <StyledQuillWrapper>
          <ReactQuill
            name="patient_history_medical_history"
            ref={reactQuillRef}
            style={{ width: "100%" }}
            id={`patient_history_medical_history`}
            value={medicalHistory?.patient_history_medical_history}
            onChange={(val) => {
              handleChange(val, 'patient_history_medical_history');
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
        <Typography style={{ color: '#4fb6bb', fontWeight: '500', fontSize: "14px" }}>{t('History of patient illness')}:</Typography>
        <StyledQuillWrapper>
          <ReactQuill
            name="patient_illness_medical_history"
            ref={reactQuillRef}
            style={{ width: "100%" }}
            id={`patient_illness_medical_history`}
            value={medicalHistory?.patient_illness_medical_history}
            onChange={(val) => {
              handleChange(val, 'patient_illness_medical_history');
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
        <Typography style={{ color: '#4fb6bb', fontWeight: '500', fontSize: "14px" }}>{t('Physical examination')}:</Typography>
        <StyledQuillWrapper>
          <ReactQuill
            name="physical_examination_medical_history"
            ref={reactQuillRef}
            style={{ width: "100%" }}
            id={`physical_examination_medical_history`}
            value={medicalHistory?.physical_examination_medical_history}
            onChange={(val) => {
              handleChange(val, 'physical_examination_medical_history');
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
        <Typography style={{ color: '#4fb6bb', fontWeight: '500', fontSize: "14px" }}>{t('Treatment plan')}:</Typography>
        <StyledQuillWrapper>
          <ReactQuill
            name="treatment_plan_medical_history"
            ref={reactQuillRef}
            style={{ width: "100%" }}
            id={`treatment_plan_medical_history`}
            value={medicalHistory?.treatment_plan_medical_history}
            onChange={(val) => {
              handleChange(val, 'treatment_plan_medical_history');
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
    {addPreviousModal && <MuiSideModal
        open={addPreviousModal}
        title="Previous Medical History"
        close={handleClose}
      >    
        <AddPrevoiusMedicalHistory
          handleAdd={handleAdd} 
          show_all_clinical_notes={SingleAptClinicObj?.staff_information?.show_all_clinical_notes}
        />
      </MuiSideModal>
    }
    </>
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

const itemStyle = {
  backgroundColor: (t) => t.palette.grey[300],
  mx: '3px',
};