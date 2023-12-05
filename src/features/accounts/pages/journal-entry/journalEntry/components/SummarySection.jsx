import { Grid, Typography } from '@mui/material';
import React from 'react';
import { useSelector } from 'react-redux';
import { getFixedAmount } from 'src/constants/helper';
import { InvoiceBox } from 'src/features/billing/styles';

const SummarySection = () => {
  const { totalCredit, totalDebit } = useSelector((state) => state.JournalSlice);
  return (
    <>
      <Grid item xs={12} md={8} xl={10}></Grid>
      <Grid sx={{}} item xs={12} md={4} xl={2}>
        <InvoiceBox>
          <Typography>Total Debit</Typography>
          <Typography>{getFixedAmount(totalDebit) || 0}</Typography>
        </InvoiceBox>
        <InvoiceBox>
          <Typography>Total Credit</Typography>
          <Typography>{getFixedAmount(totalCredit) || 0}</Typography>
        </InvoiceBox>
      </Grid>
    </>
  );
};

export default SummarySection;
