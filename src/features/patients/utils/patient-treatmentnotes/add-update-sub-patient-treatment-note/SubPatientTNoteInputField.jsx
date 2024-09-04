import { Grid, TextField } from '@mui/material';
import React from 'react';
import MuiTextField from 'src/components/form/MuiTextField';
import update from 'immutability-helper';

const SubPatientTNoteInputField = ({ index, mainIndex, questionCard, setQuestionCards, control }) => {
  const handleInputChange = (newValue) => {
    console.log('prevCards', questionCard);
    setQuestionCards((prevCards) => {
      console.log('prevCardsINNER', prevCards);
      return update(prevCards, {
        [index]: {
          $merge: { questionAns: newValue },
        },
      });
    });
  };

  return (
    <Grid item xs={12}>
      <TextField
        // name={`inputField_${questionCard?.id}`}
        label=""
        inputValue={questionCard?.questionAns || ''}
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
