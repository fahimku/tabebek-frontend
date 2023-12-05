import { Box } from '@mui/material';
import React from 'react';
import { getFixedAmount } from 'src/constants/helper';
import { calcWrapper } from 'src/features/billing/create-invoice/cash-create/CreateCashInvoice';

const InvSalesRptTableFooter = ({ calcInfo }) => {
  const cashCalcInfo = calcInfo?.cash_calculation_Info;
  const creditCalcInfo = calcInfo?.credit_calculation_Info;
  const invoiceCalcInfo = calcInfo?.invoice_calculation_Info;

  const totalVatExmpt = cashCalcInfo?.vatExemptionTotal + creditCalcInfo?.vatExemptionTotal;
  const grossWithoutDisc = invoiceCalcInfo?.grossTotal - invoiceCalcInfo?.discountAmountTotal;
  const totalNetAmount = grossWithoutDisc + invoiceCalcInfo?.vatTotal - totalVatExmpt;

  return (
    <>
      <Box sx={calcWrapper}>
        {/* <Box className="calclbl">
          <Box>Unit Price Total</Box>
          <Box className="calcvalue">{getFixedAmount(invoiceCalcInfo?.unitPriceTotal) || 0}</Box>
        </Box> */}
        <Box className="calclbl">
          <Box>Gross Amount Total</Box>
          <Box className="calcvalue">{getFixedAmount(invoiceCalcInfo?.grossTotal) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Discount Amount Total</Box>
          <Box className="calcvalue">{getFixedAmount(invoiceCalcInfo?.discountAmountTotal) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Vat Amount Total</Box>
          <Box className="calcvalue">{getFixedAmount(invoiceCalcInfo?.vatTotal) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Vat Exemption Total</Box>
          <Box className="calcvalue">{getFixedAmount(totalVatExmpt) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Net Amount Total</Box>
          <Box className="calcvalue">{getFixedAmount(totalNetAmount) || 0}</Box>
        </Box>
      </Box>
    </>
  );
};

export default InvSalesRptTableFooter;
