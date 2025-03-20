import { Grid } from '@mui/material';
import React from 'react';
import { useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import { fNumber } from 'src/utils/formatNumber';

const SalesCNFooter = () => {
  const { salesCNFooterObj } = useSelector((state) => state.SalesCNSlice);
  // console.log({ salesCNFooterObj });

  return (
    <>
      <Grid item xs={12} md={4} lg={5} xl={7}></Grid>
      <Grid item xs={12} md={4} lg={3.5} xl={2.5}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <MuiTextField
              label="Insurance Receivable"
              disabled={true}
              inputValue={fNumber(salesCNFooterObj?.insurance_credit_receivable || 0)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="VAT on Insurance Receivable"
              disabled={true}
              inputValue={fNumber(salesCNFooterObj?.vat_on_insurance_credit_receivable || 0)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Net Insurance Receivable"
              disabled={true}
              inputValue={fNumber(salesCNFooterObj?.net_insurance_credit_receivable || 0)}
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
              inputValue={fNumber(salesCNFooterObj?.gross_amount || 0)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Discount Amount"
              disabled={true}
              inputValue={fNumber(salesCNFooterObj?.discount_amount || 0)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Total Before VAT"
              disabled={true}
              inputValue={fNumber(salesCNFooterObj?.before_vat || 0)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField label="Total VAT" disabled={true} inputValue={fNumber(salesCNFooterObj?.vat_amount || 0)} />
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};

export default SalesCNFooter;
