import { Grid, TextField } from '@mui/material';
import React from 'react';
import MuiTextField from 'src/components/form/MuiTextField';
import update from 'immutability-helper';

const SubPatientTNoteInputField = ({
  index,
  mainIndex,
  questionCard,
  setQuestionCards,
  setMainQuestionCards,
  mainQuestionCards,
  control,
  grandIndex,
  sectionContent,
  setSectionContent,
}) => {
  // console.log('questionCard:::::', questionCard);
  const handleInputChange = (newValue) => {
    // Validate the structure before proceeding to avoid errors.
    if (
      !sectionContent[grandIndex] ||
      !sectionContent[grandIndex].questionsContent ||
      !sectionContent[grandIndex].questionsContent[mainIndex] ||
      !sectionContent[grandIndex].questionsContent[mainIndex].questionsContent ||
      !sectionContent[grandIndex].questionsContent[mainIndex].questionsContent[index]
    ) {
      console.error('Invalid structure or indices.');
      return;
    }

    // Perform a deep update using immutability-helper to update the specific question's answer.
    setSectionContent((prevCards) => {
      return update(prevCards, {
        [grandIndex]: {
          questionsContent: {
            [mainIndex]: {
              questionsContent: {
                [index]: {
                  $merge: { questionAns: newValue },
                },
              },
            },
          },
        },
      });
    });
  };

  return (
    <Grid item xs={12}>
      <TextField
        size="small"
        fullWidth
        // name={`inputField_${questionCard?.id}`}
        label=""
        value={questionCard?.questionAns || ''}
        // value={sectionContent[grandIndex]?.questionsContent[mainIndex]?.questionsContent[index]?.questionAns || ''}
        onChange={(e) => handleInputChange(e.target.value)}
        // isRequired={questionCard?.isRequired || false}

        // rules={{
        //   required: false,
        //   // required: questionCard?.isRequired || false,
        // }}
      />
    </Grid>
  );
};

export default SubPatientTNoteInputField;
