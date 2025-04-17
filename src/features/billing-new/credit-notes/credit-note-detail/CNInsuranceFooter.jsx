import { Grid } from '@mui/material';
import React from 'react';
import MuiTextField from 'src/components/form/MuiTextField';
import { useSelector } from 'react-redux';
import { t } from 'i18next';
import { fNumber } from 'src/utils/formatNumber';

const CNInsuranceFooter = () => {
  const { cnFooterObj } = useSelector((state) => state.CreditNoteSlice);

  return (
    <>
      <Grid item xs={12} md={4} lg={5} xl={7}></Grid>
      <Grid item xs={12} md={4} lg={3.5} xl={2.5}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <MuiTextField label="Patient Share" disabled={true} inputValue={fNumber(cnFooterObj?.patient_share || 0)} />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Patient VAT"
              disabled={true}
              inputValue={fNumber(cnFooterObj?.patient_vat_amount || 0)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Citizen VAT Exemption"
              disabled={true}
              inputValue={fNumber(cnFooterObj?.citizen_vat_exemption || 0)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Net Patient Share"
              disabled={true}
              inputValue={fNumber(cnFooterObj?.net_patient_share || 0)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Insurance Receivable"
              disabled={true}
              inputValue={fNumber(cnFooterObj?.insurance_credit_receivable || 0)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="VAT on Insurance Receivable"
              disabled={true}
              inputValue={fNumber(cnFooterObj?.vat_on_insurance_credit_receivable || 0)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Net Insurance Receivable"
              disabled={true}
              inputValue={fNumber(cnFooterObj?.net_insurance_credit_receivable || 0)}
            />
          </Grid>
        </Grid>
      </Grid>
      <Grid item xs={12} md={4} lg={3.5} xl={2.5}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <MuiTextField label="Gross Amount" disabled={true} inputValue={fNumber(cnFooterObj?.gross_amount || 0)} />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Discount Amount"
              disabled={true}
              inputValue={fNumber(cnFooterObj?.discount_amount || 0)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField label="Total Before VAT" disabled={true} inputValue={fNumber(cnFooterObj?.before_vat || 0)} />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField label="Total VAT" disabled={true} inputValue={fNumber(cnFooterObj?.vat_amount || 0)} />
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};

export default CNInsuranceFooter;
