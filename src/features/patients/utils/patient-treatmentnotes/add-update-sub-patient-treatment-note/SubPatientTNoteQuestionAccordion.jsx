import React, { useEffect } from 'react';
import SubPatientTNoteInputField from './SubPatientTNoteInputField';
import SubPatientTNoteTextArea from './SubPatientTNoteTextArea';
import SubPatientTNoteDate from './SubPatientTNoteDate';
import SubPatientTNoteRadioBtn from './SubPatientTNoteRadioBtn';
import SubPatientTNoteCheckBox from './SubPatientTNoteCheckBox';
import SubPatientTNoteBoolean from './SubPatientTNoteBoolean';
import { Box, Grid, Typography } from '@mui/material';
import { useState } from 'react';
import MuiTextField from 'src/components/form/MuiTextField';
import update from 'immutability-helper';
import SubPatientTNoteDropDown from './SubPatientTNoteDropDown';
import SubPatientTNoteBodyChart from './SubPatientTNoteBodyChart';
import SubPatientTNoteTermsAndConditions from './SubPatientTNoteTermsAndConditions';
import SubPatientTNoteMatrix from './SubPatientTNoteMatrix';

const SubPatientTNoteQuestionAccordion = ({
  index,
  mainIndex,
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
  // useEffect(() => {
  //   var newArr = questionCards?.map((item, secIndex) => {
  //     if (secIndex === index) {
  //       setQuestionCards((prevCards) => {
  //         return update(prevCards, {
  //           [index]: {
  //             $merge: {
  //               questionsContent: questionCards,
  //             },
  //           },
  //         });
  //       });
  //     }
  //   });

  //   // setQuestionCards(newArr);
  // }, [questionCards]);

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
        <Typography variant="caption">{`${questionCard?.questionDescription || ''}`}</Typography>
      </Grid>
      {questionCard?.qType === 'Short Text' && (
        <SubPatientTNoteInputField
          index={index}
          questionCard={questionCard}
          setQuestionCards={setQuestionCards}
          control={control}
          mainIndex={mainIndex}
          grandIndex={grandIndex}
          mainQuestionCards={mainQuestionCards}
          setMainQuestionCards={setMainQuestionCards}
          setSectionContent={setSectionContent}
          sectionContent={sectionContent}
        />
      )}
      {questionCard?.qType === 'Long Text' && (
        <SubPatientTNoteTextArea
          index={index}
          mainIndex={mainIndex}
          questionCard={questionCard}
          setQuestionCards={setQuestionCards}
          control={control}
        />
      )}
      {questionCard?.qType === 'Date' && (
        <SubPatientTNoteDate
          index={index}
          questionCard={questionCard}
          setQuestionCards={setQuestionCards}
          mainIndex={mainIndex}
          control={control}
        />
      )}
      {questionCard?.qType === 'Radio Button Group' && (
        <SubPatientTNoteRadioBtn
          mainIndex={mainIndex}
          index={index}
          questionCard={questionCard}
          setQuestionCards={setQuestionCards}
        />
      )}
      {questionCard?.qType === 'Checkboxes' && (
        <SubPatientTNoteCheckBox
          index={index}
          mainIndex={mainIndex}
          questionCards={questionCards}
          questionCard={questionCard}
          setQuestionCards={setQuestionCards}
          control={control}
        />
      )}
      {questionCard?.qType === 'Yes/No (Boolean)' && (
        <SubPatientTNoteBoolean
          index={index}
          mainIndex={mainIndex}
          questionCard={questionCard}
          setQuestionCards={setQuestionCards}
          control={control}
        />
      )}
      {questionCard?.qType === 'Drop Down' && (
        <SubPatientTNoteDropDown
          index={index}
          mainIndex={mainIndex}
          questionCard={questionCard}
          setQuestionCards={setQuestionCards}
          control={control}
        />
      )}
      {questionCard?.qType === 'Terms and Conditions' && (
        <SubPatientTNoteTermsAndConditions
          index={index}
          mainIndex={mainIndex}
          questionCard={questionCard}
          setQuestionCards={setQuestionCards}
          control={control}
        />
      )}
      {questionCard?.qType === 'Star Rating' && (
        <SubPatientTNoteStarsRating
          index={index}
          mainIndex={mainIndex}
          questionCard={questionCard}
          setQuestionCards={setQuestionCards}
          control={control}
        />
      )}
      {questionCard?.qType === 'Select Matrix' && (
        <SubPatientTNoteMatrix
          index={index}
          mainIndex={mainIndex}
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
                return update(prevCards, { [index]: { $merge: { details: newValue } } });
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
            mainIndex={mainIndex}
            index={index}
            questionCard={questionCard}
            setQuestionCards={setQuestionCards}
          />
        </Box>
      )}
    </>
  );
};

export default SubPatientTNoteQuestionAccordion;
