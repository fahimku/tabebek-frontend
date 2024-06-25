import { Grid } from '@mui/material';
import React from 'react';
import MuiTextField from 'src/components/form/MuiTextField';
import { useSelector } from 'react-redux';
import ModesOfPayment from 'src/features/billing-new/components/ModesOfPayment';
import { fNumber } from 'src/utils/formatNumber';

const CreditSOFooterCalc = ({ viewOnly, handleAdded, control, setValue, watch }) => {
  const { splitPaymentJson } = useSelector((state) => state?.BillsPaymentSlice);
  const { creditSOFooterObj, creditSelectedItems } = useSelector((state) => state.CreditServiceOrderSlice);

  return (
    <>
      <Grid item xs={12} lg={2} xl={6}></Grid>
      <Grid item xs={12} md={6} lg={4} xl={2}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <MuiTextField
              label="Co Insurance with VAT"
              disabled={true}
              inputValue={fNumber(creditSOFooterObj?.co_insurance_with_vat)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Citizen VAT Exemption"
              disabled={true}
              inputValue={fNumber(creditSOFooterObj?.citizen_vat_exemption)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Credit Receivable"
              disabled={true}
              inputValue={fNumber(creditSOFooterObj?.credit_receivable)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="VAT on Credit Receivable"
              disabled={true}
              inputValue={fNumber(creditSOFooterObj?.vat_on_credit_receivable)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Citizen VAT Exemption on Credit Receivable"
              disabled={true}
              inputValue={fNumber(creditSOFooterObj?.citizen_vat_exemption)}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label="Net Credit Receivable"
              disabled={true}
              inputValue={fNumber(creditSOFooterObj?.net_credit_receivable)}
            />
          </Grid>
        </Grid>
      </Grid>
      <Grid item xs={12} md={6} xl={4}>
        <Grid container spacing={2}>
          <Grid item xs={12} lg={6}>
            <MuiTextField label="Gross Amount" disabled={true} inputValue={fNumber(creditSOFooterObj?.gross_amount)} />
          </Grid>
          <Grid item xs={12} lg={6}>
            <MuiTextField
              label="Discount Amount"
              disabled={true}
              inputValue={fNumber(creditSOFooterObj?.discount_amount)}
            />
          </Grid>
          <Grid item xs={12} lg={6}>
            <MuiTextField
              label="Total Before VAT"
              disabled={true}
              inputValue={fNumber(creditSOFooterObj?.net_before_vat)}
            />
          </Grid>
          <Grid item xs={12} lg={6}>
            <MuiTextField label="Total VAT" disabled={true} inputValue={fNumber(creditSOFooterObj?.tax)} />
          </Grid>
          <Grid item xs={12} lg={6}>
            <MuiTextField label="Net Amount" disabled={true} inputValue={fNumber(creditSOFooterObj?.net_amount)} />
          </Grid>
          <Grid item xs={12} lg={6}>
            <MuiTextField label="Care Points" disabled={true} inputValue="-" />
          </Grid>
          {/* <Grid item xs={12}>
            <MuiTextField label="Available Credit" disabled={true} inputValue={fNumber(43)} />
          </Grid> */}
          <Grid item xs={12} lg={6}>
            <MuiTextField
              name="advance_amount"
              label="Advance Amount"
              disabled={true}
              inputValue="0"
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>

          <Grid item xs={12} lg={6}>
            <MuiTextField
              name="receipt_amount"
              label="Receipt Amount"
              type="number"
              disabled={creditSelectedItems && creditSelectedItems?.length === 0 ? true : viewOnly}
              inputValue={watch('receipt_amount')}
              changehandler={(newValue) => {
                if (newValue <= creditSOFooterObj?.net_amount) {
                  setValue('receipt_amount', newValue);
                } else {
                  setValue('receipt_amount', creditSOFooterObj?.net_amount);
                }
                handleAdded();
              }}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>

          <Grid item xs={12}>
            <ModesOfPayment tableData={splitPaymentJson} viewOnly={viewOnly} handleAdded={handleAdded} />
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};

export default CreditSOFooterCalc;
