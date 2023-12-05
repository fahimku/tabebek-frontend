import React from 'react';
import PatientTNoteInputField from './PatientTNoteInputField';
import PatientTNoteTextArea from './PatientTNoteTextArea';
import PatientTNoteDate from './PatientTNoteDate';
import PatientTNoteRadioBtn from './PatientTNoteRadioBtn';
import PatientTNoteCheckBox from './PatientTNoteCheckBox';
import PatientTNoteBoolean from './PatientTNoteBoolean';
import { Grid, Typography } from '@mui/material';
import { useState } from 'react';

const PatientTNoteQuestionAccordion = ({ index, questionCard, questionCards, setQuestionCards, control }) => {
  return (
    <>
      <Grid
        item
        xs={12}
        sx={{
          marginBottom: '10px',
        }}
      >
        <Typography>{`${questionCard?.questionTitle || ''}`}</Typography>
      </Grid>
      {questionCard?.qType === 'Single-Line Input' && (
        <PatientTNoteInputField
          index={index}
          questionCard={questionCard}
          setQuestionCards={setQuestionCards}
          control={control}
        />
      )}
      {questionCard?.qType === 'Long Text' && (
        <PatientTNoteTextArea
          index={index}
          questionCard={questionCard}
          setQuestionCards={setQuestionCards}
          control={control}
        />
      )}
      {questionCard?.qType === 'Date' && (
        <PatientTNoteDate
          index={index}
          questionCard={questionCard}
          setQuestionCards={setQuestionCards}
          control={control}
        />
      )}
      {questionCard?.qType === 'Radio Button Group' && (
        <PatientTNoteRadioBtn index={index} questionCard={questionCard} setQuestionCards={setQuestionCards} />
      )}
      {questionCard?.qType === 'Checkboxes' && (
        <PatientTNoteCheckBox
          index={index}
          questionCards={questionCards}
          questionCard={questionCard}
          setQuestionCards={setQuestionCards}
          control={control}
        />
      )}
      {questionCard?.qType === 'Yes/No (Boolean)' && (
        <PatientTNoteBoolean
          index={index}
          questionCard={questionCard}
          setQuestionCards={setQuestionCards}
          control={control}
        />
      )}
      <br />
    </>
  );
};

export default PatientTNoteQuestionAccordion;
