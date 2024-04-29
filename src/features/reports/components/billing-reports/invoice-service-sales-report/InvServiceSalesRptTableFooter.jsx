import { Box } from '@mui/material';
import React from 'react';
import { calcWrapper } from 'src/features/billing/create-invoice/cash-create/CreateCashInvoice';
import { fNumber } from 'src/utils/formatNumber';

const InvServiceSalesRptTableFooter = ({ calcInfo }) => {
  const invoiceCalcInfo = calcInfo?.invoice_calculation_Info;
  const cashCalcInfo = calcInfo?.cash_calculation_Info;
  const creditCalcInfo = calcInfo?.credit_calculation_Info;

  const totalVatExmpt = cashCalcInfo?.vatExemptionTotal + creditCalcInfo?.vatExemptionTotal;
  // const grossWithoutDisc = invoiceCalcInfo?.beforeVatTotal - invoiceCalcInfo?.discountAmountTotal;
  // const totalNetAmount = grossWithoutDisc + invoiceCalcInfo?.vatAmountTotal - totalVatExmpt;

  return (
    <>
      <Box sx={calcWrapper}>
        <Box className="calclbl">
          <Box>Total Amount</Box>
          <Box className="calcvalue">{fNumber(invoiceCalcInfo?.beforeVatTotal) || 0}</Box>
        </Box>
        {/* <Box className="calclbl">
          <Box>Total VAT</Box>
          <Box className="calcvalue">{fNumber(invoiceCalcInfo?.vatTotal) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Total VAT Exemption</Box>
          <Box className="calcvalue">{fNumber(totalVatExmpt) || 0}</Box>
        </Box> */}
        <Box className="calclbl">
          <Box>Total VAT</Box>
          <Box className="calcvalue">{fNumber(invoiceCalcInfo?.vatTotal - totalVatExmpt) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Total Net</Box>
          <Box className="calcvalue">{fNumber(cashCalcInfo?.netTotal) || 0}</Box>
        </Box>
      </Box>
    </>
  );
};

export default InvServiceSalesRptTableFooter;

// const invoiceCalcInfo = calcInfo?.invoice_calculation_Info;
//   const cashCalcInfo = calcInfo?.cash_calculation_Info;
//   const creditCalcInfo = calcInfo?.credit_calculation_Info;

//   const totalVatExmpt = cashCalcInfo?.vatExemptionTotal + creditCalcInfo?.vatExemptionTotal;
//   const grossWithoutDisc = invoiceCalcInfo?.grossAmountTotal - invoiceCalcInfo?.discountAmountTotal;
//   const totalNetAmount = grossWithoutDisc + invoiceCalcInfo?.vatAmountTotal - totalVatExmpt;

//   return (
//     <>
//       <Box sx={calcWrapper}>
//         <Box className="calclbl">
//           <Box>Total Amount</Box>
//           <Box className="calcvalue">{getFixedAmount(invoiceCalcInfo?.grossAmountTotal) || 0}</Box>
//         </Box>
//         <Box className="calclbl">
//           <Box>Total VAT</Box>
//           <Box className="calcvalue">{getFixedAmount(invoiceCalcInfo?.vatAmountTotal) || 0}</Box>
//         </Box>
//         <Box className="calclbl">
//           <Box>Total VAT Exemption</Box>
//           <Box className="calcvalue">{getFixedAmount(totalVatExmpt) || 0}</Box>
//         </Box>
//         <Box className="calclbl">
//           <Box>Total Net</Box>
//           <Box className="calcvalue">{getFixedAmount(totalNetAmount) || 0}</Box>
//         </Box>
//       </Box>
//     </>
//   );
