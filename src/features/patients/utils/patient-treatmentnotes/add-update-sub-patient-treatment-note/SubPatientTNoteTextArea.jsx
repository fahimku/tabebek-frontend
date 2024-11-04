import { Grid, Typography } from '@mui/material';
import React from 'react';
import MuiTextField from 'src/components/form/MuiTextField';
import update from 'immutability-helper';
import { toast } from 'react-toastify';

const SubPatientTNoteTextArea = ({ index, questionCard, setQuestionCards, control }) => {
  const handleInputAreaChange = (newValue) => {
    if (newValue.length > Number(questionCard?.inputLimit)) {
      return toast.warn('Please do not cross the limit ' + questionCard?.inputLimit)
    }
    setQuestionCards((prevCards) => {
      return update(prevCards, { [index]: { $merge: { questionAns: newValue } } });
    });
  };
  return (
    <>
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
      <Grid item xs={12}>
        <Typography varient='caption' mt={.5} align='right'>
          {(questionCard?.questionAns && questionCard?.questionAns?.length || 0) + '/' + questionCard?.inputLimit}
        </Typography>
      </Grid>
    </>
  );
};

export default SubPatientTNoteTextArea;
