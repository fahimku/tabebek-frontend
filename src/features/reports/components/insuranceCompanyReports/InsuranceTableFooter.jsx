import { Box } from '@mui/material';
import React from 'react';
import { getFixedAmount } from 'src/constants/helper';
import { calcWrapper } from 'src/features/billing/create-invoice/cash-create/CreateCashInvoice';

const InsuranceTableFooter = ({ calcInfo }) => {
  return (
    <>
      <Box sx={calcWrapper}>
        <Box className="calclbl">
          <Box>Gross Amount</Box>
          <Box className="calcvalue">{getFixedAmount(calcInfo?.gross_amount) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Discount Amount</Box>
          <Box className="calcvalue">{getFixedAmount(calcInfo?.discount_amount) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Net Before Vat</Box>
          <Box className="calcvalue">{getFixedAmount(calcInfo?.net_before_vat) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Patient Share</Box>
          <Box className="calcvalue">{getFixedAmount(calcInfo?.patient_share) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Patient Vat</Box>
          <Box className="calcvalue">{getFixedAmount(calcInfo?.patient_vat) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Patient Vat Exemption</Box>
          <Box className="calcvalue">{getFixedAmount(calcInfo?.patient_vat_exemption) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Net Patient Share</Box>
          <Box className="calcvalue">{getFixedAmount(calcInfo?.net_patient_share) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Insurance Receivable</Box>
          <Box className="calcvalue">{getFixedAmount(calcInfo?.insurance_receivable) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Vat On Insurance Receivable</Box>
          <Box className="calcvalue">{getFixedAmount(calcInfo?.vat_on_insurance_receivable) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Net Insurance Receivable</Box>
          <Box className="calcvalue">{getFixedAmount(calcInfo?.net_insurance_receivable) || 0}</Box>
        </Box>
      </Box>
    </>
  );
};

export default InsuranceTableFooter;
