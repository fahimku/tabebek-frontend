import { Box } from '@mui/material';
import React from 'react';
import { calcWrapper } from 'src/features/billing/create-invoice/cash-create/CreateCashInvoice';
import { fNumber } from 'src/utils/formatNumber';
import { t } from 'i18next';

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
          <Box>{t('total_amount')}</Box>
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
          <Box>{t('tota_vat')}</Box>
          <Box className="calcvalue">{fNumber(invoiceCalcInfo?.vatTotal - totalVatExmpt) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>{t('total_net')}</Box>
          <Box className="calcvalue">{fNumber(cashCalcInfo?.netTotal) || 0}</Box>
        </Box>
      </Box>
    </>
  );
};

export default InvServiceSalesRptTableFooter;
