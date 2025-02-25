import { Box } from '@mui/material';
import React from 'react';
import { calcWrapper } from 'src/features/billing/create-invoice/cash-create/CreateCashInvoice';
import { fNumber } from 'src/utils/formatNumber';
import { t } from 'i18next';
import { getFixedAmount } from 'src/constants/helper';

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
          <Box>{t('Unit Price')}</Box>
          <Box className="calcvalue">{getFixedAmount(calcInfo?.totalUnitPrice) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>{t('Gross Amount')}</Box>
          <Box className="calcvalue">{getFixedAmount(calcInfo?.totalDiscuentAmt) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>{t('Discount Amount')}</Box>
          <Box className="calcvalue">{getFixedAmount(calcInfo?.totalDiscuentAmt) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>{t('Before Vat Amount')}</Box>
          <Box className="calcvalue">{getFixedAmount(calcInfo?.totalBeforeVat) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>{t(' Vat Amount')}</Box>
          <Box className="calcvalue">{getFixedAmount(calcInfo?.totalPatientVatAmt + calcInfo?.totalInsCreditVatAmt) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>{t('Vat Exemption Amount')}</Box>
          <Box className="calcvalue">{getFixedAmount(calcInfo?.totalPatientVatExemptAmt + calcInfo?.totalInsCreditVatExemptAmt) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>{t('Net Amount')}</Box>
          <Box className="calcvalue">{getFixedAmount(calcInfo?.totalNetAMount) || 0}</Box>
        </Box>
      </Box>
    </>
  );
};

export default InvServiceSalesRptTableFooter;
