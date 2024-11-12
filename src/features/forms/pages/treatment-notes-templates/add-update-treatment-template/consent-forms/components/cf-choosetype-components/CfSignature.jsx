import { FormControlLabel, Grid, Radio, RadioGroup, Typography, Button, Box } from '@mui/material';
import React, { useRef } from 'react';
import update from 'immutability-helper';

function CfSignature({ index, questionCards, setQuestionCards, questionCard }) {
  const changeValue = (event) => {
    const value = event.target.value; // Extract the value from the event
    setQuestionCards((prevCards) => {
      return update(prevCards, { [index]: { $merge: { signatureType: value } } });
    });
  };

  return (
    <>
      <Grid item xs={12}>
        <Typography variant="body1">Please select a signature method:</Typography>
        <RadioGroup
          row
          value={questionCard?.signatureType || ''}
          onChange={changeValue}
          aria-label="signature options"
          name={`signature-options-${index}`}
        >
          <FormControlLabel value="Type" control={<Radio size="small" />} label="Type" />
          <FormControlLabel value="Draw" control={<Radio size="small" />} label="Draw" />
        </RadioGroup>
      </Grid>
    </>
  );
}

export default CfSignature;
