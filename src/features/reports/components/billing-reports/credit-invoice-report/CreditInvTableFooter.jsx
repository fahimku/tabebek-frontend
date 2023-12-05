import { Box } from '@mui/material';
import React from 'react';
import { getFixedAmount } from 'src/constants/helper';
import { calcWrapper } from 'src/features/billing/create-invoice/cash-create/CreateCashInvoice';

const CreditInvTableFooter = ({ calcInfo }) => {
  return (
    <>
      <Box sx={calcWrapper}>
        <Box className="calclbl">
          <Box>Amount Total</Box>
          <Box className="calcvalue">{getFixedAmount(calcInfo?.cashTotal) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>VAT Total</Box>
          <Box className="calcvalue">{getFixedAmount(calcInfo?.visaTotal) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Final Total</Box>
          <Box className="calcvalue">{getFixedAmount(calcInfo?.masterCardTotal) || 0}</Box>
        </Box>
      </Box>
    </>
  );
};

export default CreditInvTableFooter;
