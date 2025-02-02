import React from 'react';
import { useSelector } from 'react-redux';
import { fNumber } from 'src/utils/formatNumber';

const InsuranceReportFooter = () => {
  const { insuranceReportList } = useSelector((state) => state.ReportsSlice);
  const insTotalObj = insuranceReportList?.calculation_Info;
  return (
    <>
      <Box sx={calcWrapper}>
        <Box className="calclbl">
          <Box>Cash Total</Box>
          <Box className="calcvalue">{fNumber(insTotalObj?.cashTotal) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Visa Total</Box>
          <Box className="calcvalue">{fNumber(insTotalObj?.visaTotal) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Master Card Total</Box>
          <Box className="calcvalue">{fNumber(insTotalObj?.masterCardTotal) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Mada Total</Box>
          <Box className="calcvalue">{fNumber(insTotalObj?.madaTotal) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Credit Total</Box>
          <Box className="calcvalue">{fNumber(insTotalObj?.creditTotal) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Bank Total</Box>
          <Box className="calcvalue">{fNumber(insTotalObj?.banktotal) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Split Payment Total</Box>
          <Box className="calcvalue">{fNumber(insTotalObj?.splitPaymentTotal) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Others</Box>
          <Box className="calcvalue">{fNumber(insTotalObj?.otherTotal) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Final Total</Box>
          <Box className="calcvalue">{fNumber(finalTotal) || 0}</Box>
        </Box>
      </Box>
    </>
  );
};

export default InsuranceReportFooter;
