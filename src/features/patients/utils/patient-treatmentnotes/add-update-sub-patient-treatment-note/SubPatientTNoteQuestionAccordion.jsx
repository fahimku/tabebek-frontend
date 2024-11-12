import React, { useEffect } from 'react';
import SubPatientTNoteInputField from './SubPatientTNoteInputField';
import SubPatientTNoteTextArea from './SubPatientTNoteTextArea';
import SubPatientTNoteDate from './SubPatientTNoteDate';
import SubPatientTNoteRadioBtn from './SubPatientTNoteRadioBtn';
import SubPatientTNoteCheckBox from './SubPatientTNoteCheckBox';
import SubPatientTNoteBoolean from './SubPatientTNoteBoolean';
import { Box, Checkbox, FormControlLabel, Grid, Typography } from '@mui/material';
import { useState } from 'react';
import MuiTextField from 'src/components/form/MuiTextField';
import update from 'immutability-helper';
import SubPatientTNoteDropDown from './SubPatientTNoteDropDown';
import SubPatientTNoteBodyChart from './SubPatientTNoteBodyChart';
import SubPatientTNoteTermsAndConditions from './SubPatientTNoteTermsAndConditions';
import SubPatientTNoteMatrix from './SubPatientTNoteMatrix';

const SubPatientTNoteQuestionAccordion = ({
  innerQstIndex,
  secQuestIndex,
  questionCard,
  questionCards,
  setQuestionCards,
  control,
  mainQuestionCards,
  setMainQuestionCards,
  setSectionContent,
  grandIndex,
  sectionContent,
}) => {
  const handleInputAreaChange = (newValue) => {
    setQuestionCards((prevCards) => {
      return update(prevCards, { [innerQstIndex]: { $merge: { questionAns: newValue } } });
    });
  };
  return (
    <>
      <Grid
        item
        xs={12}
        sx={{
          marginBottom: '10px',
        }}
      >
        <Typography>
          {questionCard.qType === 'Terms and Conditions' ? (
            <FormControlLabel
              control={
                <Checkbox
                  size="small"
                  checked={Boolean(questionCard?.questionAns)}
                  onChange={(e) => handleInputAreaChange(e.target.checked)}
                />
              }
              label={`${questionCard?.questionTitle || ''}`}
            />
          ) : (
            <>{`${questionCard?.questionTitle || ''}`}</>
          )}

          <Typography color={'red'} component={'span'}>{`${questionCard?.isRequired ? ' *' : ''}`}</Typography>
        </Typography>

        <Typography variant="caption">{`${questionCard?.questionDescription || ''}`}</Typography>
      </Grid>
      {questionCard?.qType === 'Short Text' && (
        <SubPatientTNoteInputField
          index={innerQstIndex}
          questionCard={questionCard}
          setQuestionCards={setQuestionCards}
          control={control}
          mainIndex={secQuestIndex}
          grandIndex={grandIndex}
          mainQuestionCards={mainQuestionCards}
          setMainQuestionCards={setMainQuestionCards}
          setSectionContent={setSectionContent}
          sectionContent={sectionContent}
        />
      )}
      {questionCard?.qType === 'Long Text' && (
        <SubPatientTNoteTextArea
          index={innerQstIndex}
          mainIndex={secQuestIndex}
          questionCard={questionCard}
          setQuestionCards={setQuestionCards}
          control={control}
        />
      )}
      {questionCard?.qType === 'Date' && (
        <SubPatientTNoteDate
          index={innerQstIndex}
          questionCard={questionCard}
          setQuestionCards={setQuestionCards}
          mainIndex={secQuestIndex}
          control={control}
        />
      )}
      {questionCard?.qType === 'Radio Button' && (
        <SubPatientTNoteRadioBtn
          index={innerQstIndex}
          mainIndex={secQuestIndex}
          questionCard={questionCard}
          setQuestionCards={setQuestionCards}
        />
      )}
      {questionCard?.qType === 'Checkboxes' && (
        <SubPatientTNoteCheckBox
          index={innerQstIndex}
          mainIndex={secQuestIndex}
          questionCards={questionCards}
          questionCard={questionCard}
          setQuestionCards={setQuestionCards}
          control={control}
        />
      )}
      {questionCard?.qType === 'Yes/No' && (
        <SubPatientTNoteBoolean
          index={innerQstIndex}
          mainIndex={secQuestIndex}
          questionCard={questionCard}
          setQuestionCards={setQuestionCards}
          control={control}
        />
      )}
      {questionCard?.qType === 'Drop Down' && (
        <SubPatientTNoteDropDown
          index={innerQstIndex}
          mainIndex={secQuestIndex}
          questionCard={questionCard}
          setQuestionCards={setQuestionCards}
          control={control}
        />
      )}
      {questionCard?.qType === 'Terms and Conditions' && (
        <SubPatientTNoteTermsAndConditions
          index={innerQstIndex}
          mainIndex={secQuestIndex}
          questionCard={questionCard}
          setQuestionCards={setQuestionCards}
          control={control}
        />
      )}
      {questionCard?.qType === 'Star Rating' && (
        <SubPatientTNoteStarsRating
          index={innerQstIndex}
          mainIndex={secQuestIndex}
          questionCard={questionCard}
          setQuestionCards={setQuestionCards}
          control={control}
        />
      )}
      {questionCard?.qType === 'Select Matrix' && (
        <SubPatientTNoteMatrix
          index={innerQstIndex}
          mainIndex={secQuestIndex}
          questionCard={questionCard}
          setQuestionCards={setQuestionCards}
          control={control}
        />
      )}

      {questionCard?.isShowDetail && (
        <Box mt="1rem">
          <MuiTextField
            changehandler={(newValue) => {
              setQuestionCards((prevCards) => {
                return update(prevCards, { [innerQstIndex]: { $merge: { details: newValue } } });
              });
            }}
            inputValue={questionCard?.details || ''}
            name=""
            label={'Enter Description'}
            multiline
            rows={2}
          />
        </Box>
      )}
      {questionCard?.isAttachBodyChart && (
        <Box mt="1rem">
          <SubPatientTNoteBodyChart
            index={innerQstIndex}
            mainIndex={secQuestIndex}
            questionCard={questionCard}
            setQuestionCards={setQuestionCards}
          />
        </Box>
      )}
    </>
  );
};

export default SubPatientTNoteQuestionAccordion;
