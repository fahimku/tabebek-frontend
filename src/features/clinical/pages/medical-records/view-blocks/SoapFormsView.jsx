import React, { useEffect, useRef, useState } from 'react';
import { Grid, Typography } from '@mui/material';
import { t } from 'i18next';
import MuiTextField from 'src/components/form/MuiTextField';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { handleSoapNote } from 'src/features/clinical/config/ClinicalSlice';
import { GetMdRptSoapNoteHistory } from 'src/features/clinical/config/ClinicalApi';
import ReactQuill from 'react-quill';
import styled from "styled-components";

const SoapFormsView = ({ apptId }) => {
  const dispatch = useDispatch();
  const dataFetchRef = useRef();
  const reactQuillRef = useRef(null);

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

  const modules = {
    toolbar: [
      [{ header: [1, 2, false] }], // Heading
      ["bold", "italic", "underline"], // Formatting
      [{ list: "ordered" }, { list: "bullet" }], // Lists
      [{ align: [] }], // Alignment (Left, Center, Right, Justify)
      ["clean"], // Remove formatting
    ],
  };

  return (
    <Grid container spacing={2} marginTop={2}>
      <Grid item xs={12} md={6}>
        {/* <MuiTextField
          disabled={true}
          name="subjective_soap"
          label={t('Subjective')}
          multiline={true}
          rows={3}
          inputValue={data?.subjective_soap?.title}
          changehandler={(newValue) => {
            handleChange(newValue, 'subjective_soap');
          }}
        /> */}
        <Typography style={{ color: '#4fb6bb', fontWeight: '500', fontSize: "14px" }}>{t('Subjective')}:</Typography>
        <StyledQuillWrapper>
          <ReactQuill
            ref={reactQuillRef} // Correctly passing ref
            style={{ width: "100%" }}
            id={`subjective_soap`}
            // placeholder="Enter Subjective..."
            value={data?.subjective_soap?.title}
            // onChange={(val) => {
            //   handleChange(val, 'subjective_soap');
            // }}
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
          disabled={true}
          name="objective_soap"
          label={t('Objective')}
          multiline={true}
          rows={3}
          inputValue={data?.objective_soap?.title}
          changehandler={(newValue) => {
            handleChange(newValue, 'objective_soap');
          }}
        /> */}
        <Typography style={{ color: '#4fb6bb', fontWeight: '500', fontSize: "14px" }}>{t('Objective')}:</Typography>
        <StyledQuillWrapper>
          <ReactQuill
            ref={reactQuillRef} // Correctly passing ref
            style={{ width: "100%" }}
            id={`objective_soap`}
            // placeholder="Enter Subjective..."
            value={data?.objective_soap?.title}
            // onChange={(val) => {
            //   handleChange(val, 'objective_soap');
            // }}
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
          name="assessment_soap"
          label={t('Assessment')}
          multiline={true}
          disabled={true}
          rows={3}
          inputValue={data?.assessment_soap?.title}
          changehandler={(newValue) => {
            handleChange(newValue, 'assessment_soap');
          }}
        /> */}
        <Typography style={{ color: '#4fb6bb', fontWeight: '500', fontSize: "14px" }}>{t('Assessment')}:</Typography>
        <StyledQuillWrapper>
          <ReactQuill
            ref={reactQuillRef} // Correctly passing ref
            style={{ width: "100%" }}
            id={`assessment_soap`}
            // placeholder="Enter Subjective..."
            value={data?.assessment_soap?.title}
            // onChange={(val) => {
            //   handleChange(val, 'assessment_soap');
            // }}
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
          name="plan_soap"
          label={t('Plan')}
          multiline={true}
          rows={3}
          disabled={true}
          inputValue={data?.plan_soap?.title}
          changehandler={(newValue) => {
            handleChange(newValue, 'plan_soap');
          }}
        /> */}
        <Typography style={{ color: '#4fb6bb', fontWeight: '500', fontSize: "14px" }}>{t('Plan')}:</Typography>
        <StyledQuillWrapper>
          <ReactQuill
            ref={reactQuillRef} // Correctly passing ref
            style={{ width: "100%" }}
            id={`plan_soap`}
            // placeholder="Enter Subjective..."
            value={data?.plan_soap?.title}
            // onChange={(val) => {
            //   handleChange(val, 'plan_soap');
            // }}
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

export default SoapFormsView;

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