import { FormControlLabel, Grid, Radio, RadioGroup, Typography } from '@mui/material';
import { t } from 'i18next';
import React from 'react';
import MuiTextField from '../../../../../components/form/MuiTextField';

const Signature = ({ control, sectionIndex, questIndex }) => {
  return (
    <>
      <Grid item xs={12}>
        <Typography variant="p">Please select a signature method:</Typography>
        <RadioGroup
          row
          // value={questionCard?.questionAns || ''}
          // onChange={handleRadioChange}
          aria-label="signature options"
          
          // name={`signature-options-${index}`}
        >
          <FormControlLabel  value="signature" control={<Radio size='small' />} label="Signature" />
          <FormControlLabel value="signatureManually" control={<Radio size='small' />} label="Signature Manually" />
        </RadioGroup>
      </Grid>
    </>
  );
};

export default Signature;
