import { Box } from '@mui/material';
import React from 'react';
import { getFixedAmount } from 'src/constants/helper';
import { calcWrapper } from 'src/features/billing/create-invoice/cash-create/CreateCashInvoice';

const DiscountRptTableFooter = ({ calcInfo }) => {
  return (
    <>
      <Box sx={calcWrapper}>
        <Box className="calclbl">
          <Box>Gross Total</Box>
          <Box className="calcvalue">{getFixedAmount(calcInfo?.grossAmountTotal) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Discount Amount Total</Box>
          <Box className="calcvalue">{getFixedAmount(calcInfo?.discountAmountTotal) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Vat Amount Total</Box>
          <Box className="calcvalue">{getFixedAmount(calcInfo?.vatAmountTotal) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Net Total</Box>
          <Box className="calcvalue">{getFixedAmount(calcInfo?.netTotal) || 0}</Box>
        </Box>
      </Box>
    </>
  );
};

export default DiscountRptTableFooter;
