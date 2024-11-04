import { Grid, Typography } from '@mui/material';
import React from 'react';
import MuiTextField from 'src/components/form/MuiTextField';
import update from 'immutability-helper';
import { toast } from 'react-toastify';

const PatientTNoteInputField = ({ index, questionCard, setQuestionCards, control }) => {
  const handleInputChange = (newValue) => {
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
        // rules={{
        //   required: true,
        //   maxLength: {
        //     value: 20,
        //   },
        // }}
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

export default PatientTNoteInputField;
