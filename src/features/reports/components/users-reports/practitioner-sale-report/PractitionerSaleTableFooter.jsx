import { Box } from '@mui/material';
import React from 'react';
import { getFixedAmount } from 'src/constants/helper';
import { calcWrapper } from 'src/features/billing/create-invoice/cash-create/CreateCashInvoice';

const PractitionerSaleTableFooter = ({ calcInfo }) => {
  const calculateSum = (array, property) => {
    const total = array?.reduce((accumulator, object) => {
      return accumulator + getFixedAmount(Number(object[property] || 0));
    }, 0);

    return getFixedAmount(total);
  };
  return (
    <>
      <Box sx={calcWrapper}>
        <Box className="calclbl">
          <Box>New Patients</Box>
          <Box className="calcvalue">{calculateSum(calcInfo, 'new_patient') || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Old Patients</Box>
          <Box className="calcvalue">{calculateSum(calcInfo, 'old_patient') || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Total Patients</Box>
          <Box className="calcvalue">{calculateSum(calcInfo, 'total_patient') || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Cash Sale</Box>
          <Box className="calcvalue">{calculateSum(calcInfo, 'cash_sale') || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Credit Sale</Box>
          <Box className="calcvalue">{calculateSum(calcInfo, 'credit_sale') || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Insurance Sale</Box>
          <Box className="calcvalue">{calculateSum(calcInfo, 'insurance_sale') || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Net Sale</Box>
          <Box className="calcvalue">{calculateSum(calcInfo, 'net_sale') || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>VAT Amount</Box>
          <Box className="calcvalue">{calculateSum(calcInfo, 'vat_amount') || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>VAT Exemption</Box>
          <Box className="calcvalue">{calculateSum(calcInfo, 'vat_exemption') || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Net VAT</Box>
          <Box className="calcvalue">{calculateSum(calcInfo, 'net_vat') || 0}</Box>
        </Box>
      </Box>
    </>
  );
};

export default PractitionerSaleTableFooter;
