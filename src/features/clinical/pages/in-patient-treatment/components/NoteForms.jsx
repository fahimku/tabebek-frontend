import React, { useEffect, useRef, useState } from 'react';
import { Button, Grid, Typography,IconButton } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { handleChangeNote, handleClinicalReset, handleSoapNote, handleClinicalActivityLogs, handleResetAllClinical } from 'src/features/clinical/config/ClinicalSlice';
import { GetClinicalAppointmentNotes } from 'src/features/clinical/config/ClinicalApi';
import MedicalHistorySkeleton from '../skeletons/MedicalHistorySkeleton';
import ReactQuill from 'react-quill';
import styled from "styled-components";
import { Add, Cached } from '@mui/icons-material';
import { PreviousOtherNote } from '../../../config/ClinicalApi';
import AddPrevoiusOtherNote from './AddPrevoiusOtherNote';
import MuiSideModal from 'src/components/ui/MuiSideModal';

const NoteForms = ({ setIsDraft, disabledStatus }) => {
  const dispatch = useDispatch();
  const dataFetchRef = useRef();
  const reactQuillRef = useRef(null);
  const { pathname } = useLocation();
  const aptId = pathname?.split('/')[3];
  const patientId = pathname?.split('/')[4];
  const {
    soapNoteObj,
    SingleAptClinicObj,
    clinic_comment: { title },
  } = useSelector((state) => state.ClinicalSlice);
  const { userData } = useSelector((state) => state.AuthSlice);

  const [loading, setLoading] = useState(false);
  const [addModal, setAddModal] = useState(false);
  const [otherNoteData, setOtherNoteData] = useState('');
  

  useEffect(() => {
    if (dataFetchRef.current) return;
    dataFetchRef.current = true;
    // dispatch(handleClinicalReset());
    if (title) {
      return;
    }
    setLoading(true);
    dispatch(GetClinicalAppointmentNotes(aptId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setOtherNoteData(data?.data || "")
          setLoading(false);
        }
      });
  }, []);
  
  const handleChange = (newValue, type, prevValue) => {
    setIsDraft(true);
     if(newValue){
      dispatch(
        handleChangeNote({
          value: newValue,
          type,
        })
      );
      dispatch(
        handleClinicalActivityLogs({
          check: 'addUpdate',
          id: "Clinical Other Notes",
          newLog: newValue || 'N/A',
          updatedBy: userData?.name || "",
          prevValue: prevValue ? prevValue === "<p><br></p>" ? 'N/A' : prevValue : 'N/A',
        })
      );
    } else {
      dispatch(handleResetAllClinical());
    }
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
    handleChange("", 'title');
  };

  const copyPrevious = () => {
    setLoading(true);
    dispatch(
      PreviousOtherNote({
        patient_id: patientId,
        staff_id: SingleAptClinicObj?.staff_id,
        sub_specialty_id: SingleAptClinicObj?.sub_specialty_id,
        appointment_id: aptId,
      })
    )
      .unwrap()
      .then(({ data }) => {        
        if (data?.success) {
          handleChange(data?.data?.title || '', 'title');
        }
        setLoading(false);
      });
  };

  const addOtherNotes = () => {
    setAddModal(true)
  };

  const handleClose = () => {
    setAddModal(false)
  };

  const handleAdd = (row) => {
    handleChange(row?.clinic_comment[0]?.title || "", "title");
    handleClose();
  };
  
  const mainContent = (
    <>
    <Grid container spacing={2} marginTop={0}>
      <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'flex-end' }}>
        <IconButton onClick={() => addOtherNotes()} sx={itemStyle}>
          <Add />
        </IconButton>
        <Button size="small" variant="outlined" onClick={copyPrevious}>
          {t('copy_previous')}
        </Button>
        <IconButton onClick={() => refresh()} sx={itemStyle}>
          <Cached />
        </IconButton>
      </Grid>

      <Grid item xs={12}>
        <Typography style={{ color: '#4fb6bb', fontWeight: '500', fontSize: "14px" }}>{t('Other Notes')}:</Typography>
        <StyledQuillWrapper>
          <ReactQuill
            name="title"
            ref={reactQuillRef}
            style={{ width: "100%" }}
            id={`Subjective-1`}
            value={title}
            onChange={(val) => {
              handleChange(val, 'title', otherNoteData[0]?.title);
            }}
            modules={modules}
            sx={{
              direction: "ltr",
            }}
          />
        </StyledQuillWrapper>
      </Grid>
    </Grid>
    {addModal && <MuiSideModal
        open={addModal}
        title="Other Notes History"
        close={handleClose}
      >
        <AddPrevoiusOtherNote 
          handleAdd={handleAdd} 
          show_all_clinical_notes={SingleAptClinicObj?.staff_information?.show_all_clinical_notes} 
        />      
      </MuiSideModal>
      }
    </>
  );

  return loading ? <MedicalHistorySkeleton /> : mainContent;
};

export default NoteForms;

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