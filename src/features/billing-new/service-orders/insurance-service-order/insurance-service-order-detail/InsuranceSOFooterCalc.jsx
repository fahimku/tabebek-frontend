import { Grid } from '@mui/material';
import React from 'react';
import MuiTextField from 'src/components/form/MuiTextField';
import { fNumber } from 'src/utils/formatNumber';

const InsuranceSOFooterCalc = ({ insSOFooterObj }) => {
  return (
    <>
      <Grid item xs={12} lg={6} xl={8}></Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <MuiTextField
              label="Patient Share with VAT"
              disabled={true}
              inputValue={fNumber(insSOFooterObj?.co_insurance_with_vat)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Citizen VAT Exemption"
              disabled={true}
              inputValue={fNumber(insSOFooterObj?.citizen_vat_exemption)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField label="Net Amount" disabled={true} inputValue={fNumber(insSOFooterObj?.net_amount)} />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Insurance Receivable"
              disabled={true}
              inputValue={fNumber(insSOFooterObj?.insurance_receivable)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="VAT on Insurance Receivable"
              disabled={true}
              inputValue={fNumber(insSOFooterObj?.vat_on_insurance_receivable)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Net Insurance Receivable"
              disabled={true}
              inputValue={fNumber(insSOFooterObj?.net_insurance_receivable)}
            />
          </Grid>
        </Grid>
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <MuiTextField label="Gross Amount" disabled={true} inputValue={fNumber(insSOFooterObj?.gross_amount)} />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Discount Amount"
              disabled={true}
              inputValue={fNumber(insSOFooterObj?.discount_amount)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Total Before VAT"
              disabled={true}
              inputValue={fNumber(insSOFooterObj?.net_before_vat)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField label="Total VAT" disabled={true} inputValue={fNumber(insSOFooterObj?.tax)} />
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};

export default InsuranceSOFooterCalc;
