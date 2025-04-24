import React, { useEffect, useRef, useState } from 'react';
import { Button, Grid, Typography,IconButton } from '@mui/material';
import { t } from 'i18next';
import MuiTextField from 'src/components/form/MuiTextField';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { handleChangeNote, handleClinicalReset, handleSoapNote } from 'src/features/clinical/config/ClinicalSlice';
import { GetClinicalAppointmentNotes, GetClinicalSoapNoteHistory } from 'src/features/clinical/config/ClinicalApi';
import MedicalHistorySkeleton from '../skeletons/MedicalHistorySkeleton';
// import { SpeechToText } from 'src/components/speech-to-text';
import ReactQuill from 'react-quill';
import styled from "styled-components";
import { Cached } from '@mui/icons-material';

const NoteForms = ({ setIsDraft, disabledStatus }) => {
  const dispatch = useDispatch();
  const dataFetchRef = useRef();
  const reactQuillRef = useRef(null);
  const { pathname } = useLocation();
  const aptId = pathname?.split('/')[3];
  const {
    soapNoteObj,
    SingleAptClinicObj,
    clinic_comment: { title },
  } = useSelector((state) => state.ClinicalSlice);

  const [loading, setLoading] = useState(false);
  const [sectionType, setSectionType] = useState('');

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
          setLoading(false);
        }
      });
  }, []);

  const handleChange = (newValue, type) => {
    setIsDraft(true);
    dispatch(
      handleChangeNote({
        value: newValue,
        type,
      })
    );
  };

  const handleText = (text) => {
    handleChange(text, sectionType);
    // if (sectionType === 'title') {
    //   handleChange(`${soapNoteObj?.subjective_soap} ${text}`, sectionType);
    // }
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
  
  const mainContent = (
    <Grid container spacing={2} marginTop={0}>
      {/* <Grid item xs={12} textAlign="right">
        <SpeechToText callBackValue={handleText} sectionType={sectionType} />

      </Grid> */}

      <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'flex-end' }}>
        {!1 && (
          <Button size="small" variant="outlined">
            {t('copy_previous')}
          </Button>
        )}
        <IconButton onClick={() => refresh()} sx={itemStyle}>
          <Cached />
        </IconButton>
      </Grid>

      <Grid item xs={12}>
        {/* <MuiTextField
          disabled={disabledStatus}
          name="title"
          label={t('Note')}
          multiline={true}
          rows={5}
          inputValue={title}
          changehandler={(newValue) => {
            handleChange(newValue, 'title');
          }}
          handleOnFocus={(e) => setSectionType('title')}
        /> */}
        <Typography style={{ color: '#4fb6bb', fontWeight: '500', fontSize: "14px" }}>{t('Other Notes')}:</Typography>
        <StyledQuillWrapper>
          <ReactQuill
            name="title"
            ref={reactQuillRef}
            style={{ width: "100%" }}
            id={`Subjective-1`}
            value={title}
            onChange={(val) => {
              handleChange(val, 'title');
            }}
            modules={modules}
            sx={{
              direction: "ltr",
            }}
          />
        </StyledQuillWrapper>
      </Grid>
    </Grid>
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