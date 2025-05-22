import { Grid } from '@mui/material';
import React from 'react';
import { useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';

const SalesInsInvoiceFooter = () => {
  const { salesFooterObj } = useSelector((state) => state.SalesInvoiceSlice);

  return (
    <>
      <Grid item xs={12} md={4} lg={5} xl={7}></Grid>
      <Grid item xs={12} md={4} lg={3.5} xl={2.5}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <MuiTextField
              label="Patient Share"
              disabled={true}
              inputValue={Number(salesFooterObj?.co_insurance || 0)?.toFixed(2)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Vat on Patient Share"
              disabled={true}
              inputValue={Number(salesFooterObj?.vat_on_co_insurance || 0)?.toFixed(2)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Citizen VAT Exemption"
              disabled={true}
              inputValue={Number(salesFooterObj?.vat_exemption_co_insurance || 0)?.toFixed(2)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Insurance Receivable"
              disabled={true}
              inputValue={Number(salesFooterObj?.insurance_credit_receivable || 0)?.toFixed(2)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="VAT on Insurance Receivable"
              disabled={true}
              inputValue={Number(salesFooterObj?.vat_on_insurance_credit_receivable || 0)?.toFixed(2)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Net Insurance Receivable"
              disabled={true}
              inputValue={Number(salesFooterObj?.net_insurance_credit_receivable || 0)?.toFixed(2)}
            />
          </Grid>
        </Grid>
      </Grid>
      <Grid item xs={12} md={4} lg={3.5} xl={2.5}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <MuiTextField
              label="Gross Amount"
              disabled={true}
              inputValue={Number(salesFooterObj?.gross_amount || 0)?.toFixed(2)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Discount Amount"
              disabled={true}
              inputValue={Number(salesFooterObj?.discount_amount || 0)?.toFixed(2)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Total Before VAT"
              disabled={true}
              inputValue={Number(salesFooterObj?.net_before_vat || 0)?.toFixed(2)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField label="Total VAT" disabled={true} inputValue={Number(salesFooterObj?.tax || 0)?.toFixed(2)} />
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};

export default SalesInsInvoiceFooter;
