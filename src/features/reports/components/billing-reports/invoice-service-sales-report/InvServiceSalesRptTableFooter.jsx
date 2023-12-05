import { Box } from '@mui/material';
import React from 'react';
import { getFixedAmount } from 'src/constants/helper';
import { calcWrapper } from 'src/features/billing/create-invoice/cash-create/CreateCashInvoice';

const InvServiceSalesRptTableFooter = ({ calcInfo }) => {
  const invoiceCalcInfo = calcInfo?.invoice_calculation_Info;
  const cashCalcInfo = calcInfo?.cash_calculation_Info;
  const creditCalcInfo = calcInfo?.credit_calculation_Info;

  const totalVatExmpt = cashCalcInfo?.vatExemptionTotal + creditCalcInfo?.vatExemptionTotal;
  const grossWithoutDisc = invoiceCalcInfo?.grossAmountTotal - invoiceCalcInfo?.discountAmountTotal;
  const totalNetAmount = grossWithoutDisc + invoiceCalcInfo?.vatAmountTotal - totalVatExmpt;

  return (
    <>
      <Box sx={calcWrapper}>
        <Box className="calclbl">
          <Box>Total Amount</Box>
          <Box className="calcvalue">{getFixedAmount(invoiceCalcInfo?.grossAmountTotal) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Total VAT</Box>
          <Box className="calcvalue">{getFixedAmount(invoiceCalcInfo?.vatAmountTotal) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Total VAT Exemption</Box>
          <Box className="calcvalue">{getFixedAmount(totalVatExmpt) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Total Net</Box>
          <Box className="calcvalue">{getFixedAmount(totalNetAmount) || 0}</Box>
        </Box>
      </Box>
    </>
  );
};

export default InvServiceSalesRptTableFooter;
