import { Grid } from '@mui/material';
import React, { useEffect } from 'react';
import { fNumber } from 'src/utils/formatNumber';
import MuiTextField from 'src/components/form/MuiTextField';

const DeliveryNoteFooter = ({ totalObj, control, watch, setValue, buID, viewOnly, handleAdded }) => {
  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12} md={12} lg={6}>
          <MuiTextField label="Gross Amount" disabled={true} inputValue={fNumber(totalObj?.gross_amount)} />
        </Grid>
        <Grid item xs={12} md={12} lg={6}>
          <MuiTextField label="Discount Amount" disabled={true} inputValue={fNumber(totalObj?.discount_amount)} />
        </Grid>
        <Grid item xs={12} md={12} lg={6}>
          <MuiTextField label="Total Before VAT" disabled={true} inputValue={fNumber(totalObj?.before_vat)} />
        </Grid>
        <Grid item xs={12} md={12} lg={6}>
          <MuiTextField label="Total VAT" disabled={true} inputValue={fNumber(totalObj?.vat)} />
        </Grid>
        <Grid item xs={12} md={12} lg={6}>
          <MuiTextField
            label="Citizen VAT Exemption"
            disabled={true}
            inputValue={fNumber(totalObj?.citizen_vat_exemption)}
          />
        </Grid>
        <Grid item xs={12} md={12} lg={6}>
          <MuiTextField label="Net Amount" disabled={true} inputValue={fNumber(totalObj?.net_amount)} />
        </Grid>
        <Grid item xs={12} md={12} lg={6}>
          <MuiTextField
            name="advance_amount"
            label="Advance Amount"
            disabled={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={12} lg={6}>
          <MuiTextField
            name="receipt_amount"
            label="Receipt Amount"
            type="number"
            disabled={viewOnly || true}
            // changehandler={(newValue) => handleReceiptAmt(newValue)}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        {/* <Grid item xs={12}>
          <ModesOfPayment tableData={splitPaymentJson} viewOnly={viewOnly} handleAdded={handleAdded} />
        </Grid> */}
      </Grid>
    </>
  );
};

export default DeliveryNoteFooter;
