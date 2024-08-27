import { Grid } from '@mui/material';
import React from 'react';
import MuiTextField from 'src/components/form/MuiTextField';
import update from 'immutability-helper';

const PatientTNoteInputField = ({ index, questionCard, setQuestionCards, control }) => {
  const handleInputChange = (newValue) => {
    setQuestionCards((prevCards) => {
      return update(prevCards, { [index]: { $merge: { questionAns: newValue } } });
    });
  };
  return (
    <Grid item xs={12}>
      <MuiTextField
        name={`inputField_${questionCard?.id}`}
        label=""
        inputValue={questionCard?.questionAns || ''}
        changehandler={(newValue) => handleInputChange(newValue)}
        // isRequired={questionCard?.isRequired || false}
        // isRequired={true}
        control={control}
        // rules={{
        //   // required: true,
        //   // required: questionCard?.isRequired || false,
        // }}
      />
    </Grid>
  );
};

export default PatientTNoteInputField;
