import { Box } from '@mui/material';
import React from 'react';
import { getFixedAmount } from 'src/constants/helper';
import { calcWrapper } from 'src/features/billing/create-invoice/cash-create/CreateCashInvoice';

const ScheduledBookedRptTableFooter = ({ calcInfo }) => {
  return (
    <>
      <Box sx={calcWrapper}>
        <Box className="calclbl">
          <Box>Total Scheduled (hours):</Box>
          <Box className="calcvalue">{getFixedAmount(calcInfo?.totalScheduledHour) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Total booked (hours):</Box>
          <Box className="calcvalue">{getFixedAmount(calcInfo?.totalBookedHour) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Total booked (%):</Box>
          <Box className="calcvalue">{getFixedAmount(calcInfo?.totalBookedPresentage) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Total Bookings:</Box>
          <Box className="calcvalue">{getFixedAmount(calcInfo?.totalBookingCount) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Total Break (hours):</Box>
          <Box className="calcvalue">{getFixedAmount(calcInfo?.totalBreakHour) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>TTotal White (hours):</Box>
          <Box className="calcvalue">{getFixedAmount(calcInfo?.totalWhiteHour) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Total White(%):</Box>
          <Box className="calcvalue">{getFixedAmount(calcInfo?.totalWhitePresentage) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>Total Working (hours)</Box>
          <Box className="calcvalue">{getFixedAmount(calcInfo?.totalWorkingHour) || 0}</Box>
        </Box>
      </Box>
    </>
  );
};

export default ScheduledBookedRptTableFooter;
