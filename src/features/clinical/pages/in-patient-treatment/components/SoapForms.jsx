import React, { useEffect, useRef, useState } from 'react';
import { Button, Grid, Typography, IconButton, Box } from '@mui/material';
import { t } from 'i18next';
import MuiTextField from 'src/components/form/MuiTextField';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { handleClinicalReset, handleSoapNote } from 'src/features/clinical/config/ClinicalSlice';
import { GetClinicalSoapNoteHistory, PreviousSoapHistory } from 'src/features/clinical/config/ClinicalApi';
import MedicalHistorySkeleton from '../skeletons/MedicalHistorySkeleton';
import ReactQuill from 'react-quill';
// import { SpeechToText } from 'src/components/speech-to-text';
import styled from "styled-components";
import { Add, Cached } from '@mui/icons-material';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import AddPrevoiusSoapNote from './AddPrevoiusSoapNote';

const SoapForms = ({ setIsDraft, disabledStatus }) => {
  const dispatch = useDispatch();
  const dataFetchRef = useRef();
  const { pathname } = useLocation();
  const aptId = pathname?.split('/')[3];
  const patientId = pathname?.split('/')[4];

  const { soapNoteObj, SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);

  const [loading, setLoading] = useState(false);
  const [addSoapModal, setAddSoapModal] = useState(false);
  const [sectionType, setSectionType] = useState('');

  const reactQuillRef = useRef(null);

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

  console.log(soapNoteObj,"soapNoteObj");
  console.log(SingleAptClinicObj,"SingleAptClinicObj");
  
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
        appointment_id: aptId,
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

  const refreshSoapNotes = () => {
    handleChange(undefined, 'objective_soap');
    handleChange(undefined, 'plan_soap');
    handleChange(undefined, 'assessment_soap');
    handleChange(undefined, 'subjective_soap');
  };

  const addSoapNotes = () => {
    setAddSoapModal(true)
  };

  const handleClose = () => {
    setAddSoapModal(false)
  };

  const handleAdd = (row) => {
    row?.sop_note.forEach(note => {
      handleChange(note?.title || '', note?.keyword);
    });
    handleClose();
  };

  const mainContent = (
    <>
    <Grid container spacing={2} marginTop={0}>
      {/* <Grid item xs={12} textAlign="right">
        <SpeechToText callBackValue={handleText} sectionType={sectionType} />

      </Grid> */}
      <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'flex-end' }}>
        <IconButton onClick={() => addSoapNotes()} sx={itemStyle}>
          <Add />
        </IconButton>
        <Button size="small" variant="outlined" onClick={copyPrevious}>
          {t('copy_previous')}
        </Button>
        <IconButton onClick={() => refreshSoapNotes()} sx={itemStyle}>
          <Cached />
        </IconButton>
      </Grid>

      <Grid item xs={12} md={6}>
        {/* <MuiTextField
          disabled={disabledStatus}
          name="subjective_soap"
          label={t('Subjective')}
          multiline={true}
          rows={5}
          inputValue={soapNoteObj?.subjective_soap}
          changehandler={(newValue) => {
            handleChange(newValue, 'subjective_soap');
          }}
          handleOnFocus={(e) => setSectionType('subjective_soap')}f
        /> */}
        <Typography style={{ color: '#4fb6bb', fontWeight: '500', fontSize: "14px" }}>{t('Subjective')}:</Typography>
        <StyledQuillWrapper>
          <ReactQuill
            ref={reactQuillRef} // Correctly passing ref
            style={{ width: "100%" }}
            id={`Subjective-1`}
            // placeholder="Enter Subjective..."
            value={soapNoteObj?.subjective_soap}
            onChange={(val) => {
              handleChange(val, 'subjective_soap');
            }}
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
          name="objective_soap"
          label={t('Objective')}
          multiline={true}
          rows={5}
          inputValue={soapNoteObj?.objective_soap}
          changehandler={(newValue) => {
            handleChange(newValue, 'objective_soap');
          }}
          handleOnFocus={(e) => setSectionType('objective_soap')}
        /> */}
        <Typography style={{ color: '#4fb6bb', fontWeight: '500', fontSize: "14px" }}>{t('Objective')}:</Typography>
        <StyledQuillWrapper>
          <ReactQuill
            ref={reactQuillRef} // Correctly passing ref
            style={{ width: "100%" }}
            id={`objective_soap-1`}
            // placeholder="Enter Objective..."
            value={soapNoteObj?.objective_soap}
            onChange={(val) => {
              handleChange(val, 'objective_soap');
            }}
            modules={modules}
            sx={{
              direction: "ltr",
            }}
          />
        </StyledQuillWrapper>
      </Grid>
      <Grid item xs={12} md={6}>
        {/* <MuiTextField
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
        /> */}
        <Typography style={{ color: '#4fb6bb', fontWeight: '500', fontSize: "14px" }}>{t('Assessment')}:</Typography>
        <StyledQuillWrapper>
          <ReactQuill
            ref={reactQuillRef} // Correctly passing ref
            style={{ width: "100%" }}
            id={`assessment_soap-1`}
            // placeholder="Enter Objective..."
            value={soapNoteObj?.assessment_soap}
            onChange={(val) => {
              handleChange(val, 'assessment_soap');
            }}
            modules={modules}
            sx={{
              direction: "ltr",
            }}
          />
        </StyledQuillWrapper>
      </Grid>
      <Grid item xs={12} md={6}>
        {/* <MuiTextField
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
        /> */}
        <Typography style={{ color: '#4fb6bb', fontWeight: '500', fontSize: "14px" }}>{t('Plan')}:</Typography>
        <StyledQuillWrapper>
          <ReactQuill
            ref={reactQuillRef} // Correctly passing ref
            style={{ width: "100%" }}
            id={`plan_soap-1`}
            // placeholder="Enter Plan..."
            value={soapNoteObj?.plan_soap}
            onChange={(val) => {
              handleChange(val, 'plan_soap');
            }}
            modules={modules}
            sx={{
              direction: "ltr",
            }}
          />
        </StyledQuillWrapper>
      </Grid>
    </Grid>

     {addSoapModal && <MuiSideModal
        open={addSoapModal}
        title="Soap Notes History"
        close={handleClose}
      >
        <AddPrevoiusSoapNote 
          handleAdd={handleAdd} 
          show_all_clinical_notes={SingleAptClinicObj?.staff_information?.show_all_clinical_notes} 
        />      
      </MuiSideModal>
      }
      </>
  );

  return loading ? <MedicalHistorySkeleton /> : mainContent;
};

export default SoapForms;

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