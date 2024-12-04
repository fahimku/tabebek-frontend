import { Grid, Typography } from '@mui/material';
import React from 'react';
import MuiTextField from 'src/components/form/MuiTextField';
import update from 'immutability-helper';
import { toast } from 'react-toastify';

const SubPatientTNoteTextArea = ({ index, questionCard, setQuestionCards, control }) => {
  const handleInputAreaChange = (newValue) => {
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
      {questionCard?.inputLimit > 0 && (
        <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography color="primary" variant="caption" mt={0.5} align="left">
            Min: {questionCard?.inputLimit || 0}
          </Typography>
          <Typography
            variant="caption"
            mt={0.5}
            align="right"
            color={(questionCard?.questionAns?.length || 0) > questionCard?.inputLimit ? 'primary' : 'error'}
          >
            {(questionCard?.questionAns?.length || 0) + '/' + (questionCard?.inputLimit || 0)}
          </Typography>
        </Grid>
      )}
    </>
  );
};

export default SubPatientTNoteTextArea;
