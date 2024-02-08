import { Grid } from '@mui/material';
import React, { useEffect } from 'react';
import { fNumber } from 'src/utils/formatNumber';
import MuiTextField from 'src/components/form/MuiTextField';
import { useDispatch } from 'react-redux';
import { handleCashInvoiceStatus } from '../config/CashInvoiceSlice';
import { useSelector } from 'react-redux';
import ModesOfPayment from 'src/features/billing-new/components/ModesOfPayment';
import { useLocation } from 'react-router-dom';

const AddCashInvoiceFooter = ({ totalObj, control, watch, setValue, buID, viewOnly, handleAdded }) => {
  const dispatch = useDispatch();
  const { state } = useLocation();
  const { splitPaymentJson } = useSelector((state) => state?.BillsPaymentSlice);
  const { ciAdvancePaymentsList } = useSelector((state) => state.CashInvoiceSlice);

  useEffect(() => {
    if (ciAdvancePaymentsList?.length > 0) {
      const newAdvance = ciAdvancePaymentsList.reduce((a, item) => a + parseFloat(item?.allocate_amount), 0);
      setValue('advance_amount', newAdvance);
    }
  }, [ciAdvancePaymentsList]);

  useEffect(() => {
    if (
      state?.section_type === 'Calendar' ||
      state?.section_type === 'CalendarScreen'
      // &&
      // ciAdvancePaymentsList?.length <= 0
    ) {
      console.log(state?.section_type, totalObj?.net_amount);
      setValue('receipt_amount', totalObj?.net_amount);
    }
  }, [totalObj]);

  // console.log(ciAdvancePaymentsList);

  // setValue('advance_amount', fNumber(totalObj?.net_amount));
  //     ciAdvancePaymentsList?.map((item, indx) => {
  //       dispatch(
  //         handleCIAdvance({
  //           check: 'allowAmt',
  //           newValue: totalObj?.net_amount,
  //           index: indx,
  //         })
  //       );
  //     });

  const handleReceiptAmt = (newValue) => {
    var netAmt = parseFloat(totalObj?.net_amount);
    var value = parseFloat(newValue);
    if (value > netAmt) setValue('receipt_amount', totalObj?.net_amount);
    else {
      setValue('receipt_amount', newValue);
    }
    dispatch(handleCashInvoiceStatus(true));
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

// const handleModeOpen = () => {
//   if (paymentModeList?.length === 0) {
//     dispatch(BranchPaymentModes(buID))
//       .unwrap()
//       .then(({ data }) => {
//         if (data?.success) {
//           setPaymentModeList(data?.data);
//         }
//       });
//   }
// };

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
