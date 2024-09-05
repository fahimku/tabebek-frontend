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
  sectionContent,
  setSectionContent,
}) => {
  console.log('questionCard:::::', questionCard);
  const handleInputChange = (newValue) => {
    console.log('index, mainIndex', index, mainIndex);

    setSectionContent((prevCards) => {
      return update(prevCards, {
        [mainIndex]: {
          questionsContent: {
            [index]: {
              $merge: { questionAns: newValue },
            },
          },
        },
      });
    });

    // setMainQuestionCards((prevCards) => {
    //   console.log('prevCardsINNER', prevCards);
    //   return update(prevCards, {
    //     [index]: {
    //       $merge: { questionAns: newValue },
    //     },
    //   });
    // });
  };

  return (
    <Grid item xs={12}>
      <TextField
        size="small"
        fullWidth
        // name={`inputField_${questionCard?.id}`}
        label=""
        inputValue={questionCard?.questionAns || ''}
        // value={sectionContent[mainIndex].questionsContent[index]?.questionAns || ''}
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
