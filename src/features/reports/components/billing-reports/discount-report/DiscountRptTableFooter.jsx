import { Box } from '@mui/material';
import React from 'react';
import { getFixedAmount } from 'src/constants/helper';
import { calcWrapper } from 'src/features/billing/create-invoice/cash-create/CreateCashInvoice';
import { t } from 'i18next';

const DiscountRptTableFooter = ({ calcInfo }) => {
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

export default DiscountRptTableFooter;
