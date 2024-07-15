import { Grid } from '@mui/material';
import React, { useEffect } from 'react';
import MuiTextField from 'src/components/form/MuiTextField';
import { useSelector } from 'react-redux';
import ModesOfPayment from 'src/features/billing-new/components/ModesOfPayment';
import { fNumber } from 'src/utils/formatNumber';

const InsuranceSOFooterCalc = ({ viewOnly, handleAdded, control, setValue, watch }) => {
  const { splitPaymentJson } = useSelector((state) => state?.BillsPaymentSlice);
  const { insSOFooterObj } = useSelector((state) => state.ServiceOrderInsuranceSlice);
  const { totalUnallocatedAmt } = useSelector((state) => state.ServiceOrderSlice);

  useEffect(() => {
    if (insSOFooterObj?.net_amount > 0) {
      var netAmt =
        insSOFooterObj?.net_amount > totalUnallocatedAmt ? insSOFooterObj?.net_amount - totalUnallocatedAmt : 0;
      setValue('receipt_amount', netAmt);
    }
  }, [insSOFooterObj?.net_amount, totalUnallocatedAmt]);

  return (
    <>
      <Grid item xs={12} lg={2} xl={6}></Grid>
      <Grid item xs={12} md={6} lg={4} xl={2}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <MuiTextField
              label="Co Insurance with VAT"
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
      <Grid item xs={12} md={6} xl={4}>
        <Grid container spacing={2}>
          <Grid item xs={12} lg={6}>
            <MuiTextField label="Gross Amount" disabled={true} inputValue={fNumber(insSOFooterObj?.gross_amount)} />
          </Grid>
          <Grid item xs={12} lg={6}>
            <MuiTextField
              label="Discount Amount"
              disabled={true}
              inputValue={fNumber(insSOFooterObj?.discount_amount)}
            />
          </Grid>
          <Grid item xs={12} lg={6}>
            <MuiTextField
              label="Total Before VAT"
              disabled={true}
              inputValue={fNumber(insSOFooterObj?.net_before_vat)}
            />
          </Grid>
          <Grid item xs={12} lg={6}>
            <MuiTextField label="Total VAT" disabled={true} inputValue={fNumber(insSOFooterObj?.tax)} />
          </Grid>
          <Grid item xs={12} lg={6}>
            <MuiTextField label="Net Amount" disabled={true} inputValue={fNumber(insSOFooterObj?.net_amount)} />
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
              inputValue={totalUnallocatedAmt}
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
              disabled={viewOnly}
              inputValue={watch('receipt_amount')}
              changehandler={(newValue) => {
                if (newValue < 0) return;
                var netAmt = fNumber(insSOFooterObj?.net_amount);
                if (newValue <= netAmt) {
                  setValue('receipt_amount', newValue);
                } else {
                  setValue('receipt_amount', netAmt);
                }
                handleAdded(true);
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

export default InsuranceSOFooterCalc;
