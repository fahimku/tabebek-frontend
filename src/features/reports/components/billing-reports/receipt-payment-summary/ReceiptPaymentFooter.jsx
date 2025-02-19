import { Box } from '@mui/material';
import React from 'react';
import { useSelector } from 'react-redux';
import { getFixedAmount } from 'src/constants/helper';
import { calcWrapper } from 'src/features/billing/create-invoice/cash-create/CreateCashInvoice';

const ReceiptPaymentFooter = () => {
  const { receiptPaymentList } = useSelector((state) => state.ReportsSlice);
  return (
    <>
      <Box sx={calcWrapper}>
        <Box className="calclbl" >
          <Box>Total Receipts</Box>
          <Box className="calcvalue">{getFixedAmount(receiptPaymentList?.pay_receipt_calculation) || 0}</Box>
        </Box>
        <Box className="calclbl" >
          <Box>Total Payments</Box>
          <Box className="calcvalue">{getFixedAmount(receiptPaymentList?.receive_calculation_Info) || 0}</Box>
        </Box>
      </Box>
    </>
  );
};

export default ReceiptPaymentFooter;
