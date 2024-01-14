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

const AddCashInvoiceFooter = ({ totalObj, control, watch, setValue, buID, viewOnly }) => {
  const dispatch = useDispatch();
  const { ciAdvancePaymentsList } = useSelector((state) => state.CashInvoiceSlice);

  const [paymentModeList, setPaymentModeList] = useState([]);

  useEffect(() => {
    if (ciAdvancePaymentsList?.length > 0) {
      var newAdvance = 0;
      ciAdvancePaymentsList?.map((item) => {
        newAdvance += parseFloat(item?.allocate_amount);
      });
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
      <Grid item xs={12}>
        <Box sx={calcWrapper}>
          <Box className="calclbl">
            <Box>Gross Amount</Box>
            <Box className="calcvalue">{fNumber(totalObj?.gross_amount)}</Box>
          </Box>
          <Box className="calclbl">
            <Box>Discount Amount</Box>
            <Box className="calcvalue">{fNumber(totalObj?.discount_amount)}</Box>
          </Box>
          <Box className="calclbl">
            <Box>Total Before VAT</Box>
            <Box className="calcvalue">{fNumber(totalObj?.before_vat)}</Box>
          </Box>
          <Box className="calclbl">
            <Box>Total VAT</Box>
            <Box className="calcvalue">{fNumber(totalObj?.vat)}</Box>
          </Box>
          <Box className="calclbl">
            <Box>Citizen VAT Exemption</Box>
            <Box className="calcvalue">{fNumber(totalObj?.citizen_vat_exemption)}</Box>
          </Box>
          <Box className="calclbl">
            <Box>Net Amount</Box>
            <Box className="calcvalue">{fNumber(totalObj?.net_amount)}</Box>
          </Box>
          <Box className="calclbl">
            <Box>Advance Amount</Box>
            <Box className="calcvalue">
              <MuiTextField
                name="advance_amount"
                label=""
                type="number"
                disabled={true}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Box>
          </Box>
          <Box className="calclbl">
            <Box>Receipt Amount</Box>
            <Box className="calcvalue">
              <MuiTextField
                name="receipt_amount"
                label=""
                type="number"
                disabled={viewOnly}
                changehandler={(newValue) => handleReceiptAmt(newValue)}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Box>
          </Box>
          <Box className="calclbl">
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
                  // setValue('account_paid_to', {
                  //   id: newValue?.id,
                  //   account_type_id: '',
                  //   account_code: newValue?.account_code,
                  //   english_name: newValue?.english_name,
                  //   arabic_name: '',
                  //   enable_status: false,
                  //   account_category_information: null,
                  // });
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
          </Box>
        </Box>
      </Grid>
    </>
  );
};

export default AddCashInvoiceFooter;
