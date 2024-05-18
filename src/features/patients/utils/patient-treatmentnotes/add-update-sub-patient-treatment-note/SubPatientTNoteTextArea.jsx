import { Grid } from '@mui/material';
import React from 'react';
import MuiTextField from 'src/components/form/MuiTextField';
import update from 'immutability-helper';

const SubPatientTNoteTextArea = ({ index, questionCard, setQuestionCards, control }) => {
  const handleInputAreaChange = (newValue) => {
    setQuestionCards((prevCards) => {
      return update(prevCards, { [index]: { $merge: { questionAns: newValue } } });
    });
  };
  return (
    <Grid item xs={12}>
      <MuiTextField
        name={`textarea_${questionCard?.id}`}
        label=""
        rows={3}
        multiline={true}
        inputValue={questionCard?.questionAns || ''}
        changehandler={(newValue) => handleInputAreaChange(newValue)}
        control={control}
        rules={{
          required: false,
        }}
      />
    </Grid>
  );
};

export default SubPatientTNoteTextArea;
