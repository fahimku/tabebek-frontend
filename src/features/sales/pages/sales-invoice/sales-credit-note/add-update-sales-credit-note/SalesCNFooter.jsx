import { Grid } from '@mui/material';
import React from 'react';
import { useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';

const SalesCNFooter = () => {
  const { salesCNFooterObj } = useSelector((state) => state.SalesCNSlice);

  return (
    <>
      <Grid item xs={12} md={4} lg={5} xl={7}></Grid>
      <Grid item xs={12} md={4} lg={3.5} xl={2.5}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <MuiTextField
              label="Patient Share"
              disabled={true}
              inputValue={Number(salesCNFooterObj?.co_insurance || 0)?.toFixed(2)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Vat on Patient Share"
              disabled={true}
              inputValue={Number(salesCNFooterObj?.vat_on_co_insurance || 0)?.toFixed(2)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Citizen VAT Exemption"
              disabled={true}
              inputValue={Number(salesCNFooterObj?.vat_exemption_co_insurance || 0)?.toFixed(2)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Insurance Receivable"
              disabled={true}
              inputValue={Number(salesCNFooterObj?.insurance_credit_receivable || 0)?.toFixed(2)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="VAT on Insurance Receivable"
              disabled={true}
              inputValue={Number(salesCNFooterObj?.vat_on_insurance_credit_receivable || 0)?.toFixed(2)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Net Insurance Receivable"
              disabled={true}
              inputValue={Number(salesCNFooterObj?.net_insurance_credit_receivable || 0)?.toFixed(2)}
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
              inputValue={Number(salesCNFooterObj?.gross_amount || 0)?.toFixed(2)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Discount Amount"
              disabled={true}
              inputValue={Number(salesCNFooterObj?.discount_amount || 0)?.toFixed(2)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Total Before VAT"
              disabled={true}
              inputValue={Number(salesCNFooterObj?.net_before_vat || 0)?.toFixed(2)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Total VAT"
              disabled={true}
              inputValue={Number(salesCNFooterObj?.tax || 0)?.toFixed(2)}
            />
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};

export default SalesCNFooter;
