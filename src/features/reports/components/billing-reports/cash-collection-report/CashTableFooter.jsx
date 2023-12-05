import { Box } from '@mui/material';
import React, { useState } from 'react';
import { useEffect } from 'react';
import { getFixedAmount } from 'src/constants/helper';
import { calcWrapper } from 'src/features/billing/create-invoice/cash-create/CreateCashInvoice';

const CashTableFooter = ({ calcInfo }) => {
  const [finalTotal, setFinalTotal] = useState();

  useEffect(() => {
    setFinalTotal(
      calcInfo?.cashTotal +
        calcInfo?.visaTotal +
        calcInfo?.masterCardTotal +
        calcInfo?.madaTotal +
        calcInfo?.creditTotal +
        calcInfo?.banktotal +
        calcInfo?.splitPaymentTotal +
        calcInfo?.otherTotal
    );
  }, [calcInfo]);

  return (
    <>
      <Box sx={calcWrapper}>
        <Box className="calclbl">
          <Box>Cash Total</Box>
          <Box className="calcvalue">{getFixedAmount(calcInfo?.cashTotal) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Visa Total</Box>
          <Box className="calcvalue">{getFixedAmount(calcInfo?.visaTotal) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Master Card Total</Box>
          <Box className="calcvalue">{getFixedAmount(calcInfo?.masterCardTotal) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Mada Total</Box>
          <Box className="calcvalue">{getFixedAmount(calcInfo?.madaTotal) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Credit Total</Box>
          <Box className="calcvalue">{getFixedAmount(calcInfo?.creditTotal) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Bank Total</Box>
          <Box className="calcvalue">{getFixedAmount(calcInfo?.banktotal) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Split Payment Total</Box>
          <Box className="calcvalue">{getFixedAmount(calcInfo?.splitPaymentTotal) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Others</Box>
          <Box className="calcvalue">{getFixedAmount(calcInfo?.otherTotal) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Final Total</Box>
          <Box className="calcvalue">{getFixedAmount(finalTotal) || 0}</Box>
        </Box>
      </Box>
    </>
  );
};

export default CashTableFooter;
