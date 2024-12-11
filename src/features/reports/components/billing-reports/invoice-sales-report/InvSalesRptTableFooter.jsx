import { Box } from '@mui/material';
import React from 'react';
import { calcWrapper } from 'src/features/billing/create-invoice/cash-create/CreateCashInvoice';
import { fNumber } from 'src/utils/formatNumber';
import { t } from 'i18next';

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
          <Box>{t('invoice_created_by')}</Box>
          <Box className="calcvalue">{fNumber(invoiceCalcInfo?.grossTotal) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>{t('discount_amount_total')}</Box>
          <Box className="calcvalue">{fNumber(invoiceCalcInfo?.discountAmountTotal) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>{t('vat_amount_total')}</Box>
          <Box className="calcvalue">{fNumber(invoiceCalcInfo?.vatTotal) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>{t('vat_exemption_total')}</Box>
          <Box className="calcvalue">{fNumber(totalVatExmpt) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>{t('net_amount_total')}</Box>
          <Box className="calcvalue">{fNumber(totalNetAmount) || 0}</Box>
        </Box>
      </Box>
    </>
  );
};

export default InvSalesRptTableFooter;
