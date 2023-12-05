import { Box } from '@mui/material';
import React from 'react';
import { getFixedAmount } from 'src/constants/helper';
import { calcWrapper } from 'src/features/billing/create-invoice/cash-create/CreateCashInvoice';

const CashSalesTableFooter = ({ calcInfo }) => {
  return (
    <>
      <Box sx={calcWrapper}>
        <Box className="calclbl">
          <Box>Total Sales</Box>
          <Box className="calcvalue">{getFixedAmount(calcInfo?.totalAmount) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Total Vat</Box>
          <Box className="calcvalue">{getFixedAmount(calcInfo?.totalVat) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Net Sales</Box>
          <Box className="calcvalue">{getFixedAmount(calcInfo?.totalFinal) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Total Paid</Box>
          <Box className="calcvalue">{getFixedAmount(calcInfo?.totalPaid) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Total Pending</Box>
          <Box className="calcvalue">{getFixedAmount(calcInfo?.totalPending) || 0}</Box>
        </Box>
      </Box>
    </>
  );
};

export default CashSalesTableFooter;
