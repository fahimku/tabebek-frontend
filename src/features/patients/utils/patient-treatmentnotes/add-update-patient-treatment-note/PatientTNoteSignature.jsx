import styled from '@emotion/styled';
import { FormControlLabel, Grid, Radio, RadioGroup, Stack, Switch, Typography } from '@mui/material';
import React from 'react';
import update from 'immutability-helper';

const PatientTNoteSignature = ({ index, questionCard, setQuestionCards }) => {
  console.log('icmginikjiji')
  const handleBooleanChange = (newValue) => {
    setQuestionCards((prevCards) => {
      return update(prevCards, { [index]: { $merge: { questionAns: newValue } } });
    });
  };

  return (
    <>
      <Grid item xs={12}>
        <Typography variant="h6">Please select a signature method:</Typography>
        <RadioGroup
          row
          value={questionCard?.questionAns || ''}
          onChange={handleRadioChange}
          aria-label="signature options"
          name={`signature-options-${index}`}
        >
          <FormControlLabel value="signature" control={<Radio />} label="Signature" />
          <FormControlLabel value="signatureManually" control={<Radio />} label="Signature Manually" />
        </RadioGroup>
      </Grid>
    </>
  );
};

export default PatientTNoteSignature;
