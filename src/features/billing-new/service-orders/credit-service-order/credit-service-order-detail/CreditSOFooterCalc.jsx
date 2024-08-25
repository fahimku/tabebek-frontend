import { Grid } from '@mui/material';
import React from 'react';
import MuiTextField from 'src/components/form/MuiTextField';
import { useSelector } from 'react-redux';

const CreditSOFooterCalc = () => {
  const { creditSOFooterObj } = useSelector((state) => state.CreditServiceOrderSlice);

  return (
    <>
      <Grid item xs={12} md={2} lg={5} xl={6}></Grid>
      <Grid item xs={12} md={5} lg={3.5} xl={3}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <MuiTextField
              label="Patient Share with VAT"
              disabled={true}
              inputValue={Number(creditSOFooterObj?.co_insurance_with_vat || 0)?.toFixed(2)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Citizen VAT Exemption"
              disabled={true}
              inputValue={Number(creditSOFooterObj?.citizen_vat_exemption || 0)?.toFixed(2)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Net Patient Share"
              disabled={true}
              inputValue={Number(creditSOFooterObj?.net_amount || 0)?.toFixed(2)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Credit Receivable"
              disabled={true}
              inputValue={Number(creditSOFooterObj?.credit_receivable || 0)?.toFixed(2)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="VAT on Credit Receivable"
              disabled={true}
              inputValue={Number(creditSOFooterObj?.vat_on_credit_receivable || 0)?.toFixed(2)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Citizen VAT Exemption on Credit Receivable"
              disabled={true}
              inputValue={Number(creditSOFooterObj?.vat_exemption_credit_receivable || 0)?.toFixed(2)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Net Credit Receivable"
              disabled={true}
              inputValue={Number(creditSOFooterObj?.net_credit_receivable || 0)?.toFixed(2)}
            />
          </Grid>
        </Grid>
      </Grid>
      <Grid item xs={12} md={5} lg={3.5} xl={3}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <MuiTextField
              label="Gross Amount"
              disabled={true}
              inputValue={Number(creditSOFooterObj?.gross_amount || 0)?.toFixed(2)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Discount Amount"
              disabled={true}
              inputValue={Number(creditSOFooterObj?.discount_amount || 0)?.toFixed(2)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Total Before VAT"
              disabled={true}
              inputValue={Number(creditSOFooterObj?.net_before_vat || 0)?.toFixed(2)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Total VAT"
              disabled={true}
              inputValue={Number(creditSOFooterObj?.tax || 0)?.toFixed(2)}
            />
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};

export default CreditSOFooterCalc;
