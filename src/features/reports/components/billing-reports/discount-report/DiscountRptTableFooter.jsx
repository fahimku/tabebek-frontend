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
          <Box>{t('gross_amount_total')}</Box>
          <Box className="calcvalue">{getFixedAmount(calcInfo?.grossAmountTotal) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>{t('discount_amount_total')}</Box>
          <Box className="calcvalue">{getFixedAmount(calcInfo?.discountAmountTotal) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>{t('vat_amount_total')}</Box>
          <Box className="calcvalue">{getFixedAmount(calcInfo?.vatAmountTotal) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>{t('net_amount_total')}</Box>
          <Box className="calcvalue">{getFixedAmount(calcInfo?.netTotal) || 0}</Box>
        </Box>
      </Box>
    </>
  );
};

export default DiscountRptTableFooter;
