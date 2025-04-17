import React, { useEffect, useRef, useState } from 'react';
import { Grid, Typography } from '@mui/material';
import { t } from 'i18next';
import MuiTextField from 'src/components/form/MuiTextField';
import { useDispatch, useSelector } from 'react-redux';
import { handleSoapNote } from 'src/features/clinical/config/ClinicalSlice';
import { GetViewClinicalAppointmentNotes } from 'src/features/clinical/config/ClinicalApi';
import ReactQuill from 'react-quill';
import styled from "styled-components";

const NoteFormView = ({ apptId }) => {
  const dispatch = useDispatch();
  const dataFetchRef = useRef();
  const reactQuillRef = useRef(null);

  const [data, setData] = useState(null);

  useEffect(() => {
    if (dataFetchRef.current) return;
    dataFetchRef.current = true;

    dispatch(GetViewClinicalAppointmentNotes(apptId))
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
      <Grid item xs={12}>
        {/* <MuiTextField
          name="note"
          label={t('Note')}
          multiline={true}
          rows={7}
          disabled={true}
          inputValue={(data && data.length > 0 && data[0]?.title) || ''}
          changehandler={(newValue) => {
            handleChange(newValue, 'plan_soap');
          }}
        /> */}
        <Typography style={{ color: '#4fb6bb', fontWeight: '500', fontSize: "14px" }}>{t('Other Note')}:</Typography>
        <StyledQuillWrapper>
          <ReactQuill
            ref={reactQuillRef} // Correctly passing ref
            style={{ width: "100%" }}
            id={`note`}
            value={(data && data.length > 0 && data[0]?.title) || ''}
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
};

export default NoteFormView;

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