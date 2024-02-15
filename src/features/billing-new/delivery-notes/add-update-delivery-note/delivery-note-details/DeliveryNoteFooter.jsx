import { Grid } from '@mui/material';
import React, { useEffect } from 'react';
import { fNumber } from 'src/utils/formatNumber';
import MuiTextField from 'src/components/form/MuiTextField';

const DeliveryNoteFooter = ({ totalObj }) => {
  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <MuiTextField label="Grand Total" disabled={true} inputValue={fNumber(totalObj?.grand_total)} />
        </Grid>
      </Grid>
    </>
  );
};

export default DeliveryNoteFooter;
