import { Box, Grid } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { fNumber } from 'src/utils/formatNumber';
import { calcWrapper } from '../../create-invoice/cash-create/CreateCashInvoice';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { t } from 'i18next';
import MuiTextField from 'src/components/form/MuiTextField';
import { BranchPaymentModes } from 'src/features/billing-new/payments/config/BillsPaymentApi';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { handleCashInvoiceStatus } from '../config/CashInvoiceSlice';
import { useSelector } from 'react-redux';
import ModesOfPayment from 'src/features/billing-new/components/ModesOfPayment';

const AddCashInvoiceFooter = ({ totalObj, control, watch, setValue, buID, viewOnly, handleAdded }) => {
  const dispatch = useDispatch();
  const { splitPaymentJson } = useSelector((state) => state?.BillsPaymentSlice);
  const { ciAdvancePaymentsList } = useSelector((state) => state.CashInvoiceSlice);

  const [paymentModeList, setPaymentModeList] = useState([]);

  useEffect(() => {
    if (ciAdvancePaymentsList?.length > 0) {
      const newAdvance = ciAdvancePaymentsList.reduce(
        (accumulator, item) => accumulator + parseFloat(item?.allocate_amount),
        0
      );
      setValue('advance_amount', fNumber(newAdvance));
    }
  }, [ciAdvancePaymentsList]);

  const handleReceiptAmt = (newValue) => {
    var netAmt = parseFloat(totalObj?.net_amount);
    var value = parseFloat(newValue);
    if (value > netAmt) setValue('receipt_amount', totalObj?.net_amount);
    else {
      setValue('receipt_amount', newValue);
    }
    dispatch(handleCashInvoiceStatus(true));
  };

  const handleModeOpen = () => {
    if (paymentModeList?.length === 0) {
      dispatch(BranchPaymentModes(buID))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setPaymentModeList(data?.data);
          }
        });
    }
  };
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
            disabled={viewOnly}
            changehandler={(newValue) => handleReceiptAmt(newValue)}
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
    </>
  );
};

export default AddCashInvoiceFooter;
{
  /* <Box className="calclbl">
            <Box>Payment Method</Box>
            <Box className="calcvalue">
              <MuiAutoComplete
                name="payment_mode_id"
                label=""
                disabled={viewOnly}
                list={paymentModeList}
                isOptionEqualToValue={(option, value) => option?.id === value?.id}
                getOptionLabel={(option) => option?.mode || ''}
                changehandler={(newValue) => {
                  if (newValue?.mode === 'Cash') {
                    setValue('payment_transaction_id', '');
                  }
                  dispatch(handleCashInvoiceStatus(true));
                }}
                onOpen={() => handleModeOpen()}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Box>
          </Box>
          <Box className="calclbl">
            <Box>Payment Reference</Box>
            <Box className="calcvalue">
              <MuiTextField
                name="payment_transaction_id"
                label=""
                disabled={viewOnly}
                changehandler={() => {
                  dispatch(handleCashInvoiceStatus(true));
                }}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Box>
          </Box> */
}
