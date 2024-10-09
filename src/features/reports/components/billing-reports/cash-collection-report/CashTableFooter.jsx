import { Box } from '@mui/material';
import React from 'react';
import { useSelector } from 'react-redux';
import { calcWrapper } from 'src/features/billing/create-invoice/cash-create/CreateCashInvoice';
import { fNumber } from 'src/utils/formatNumber';

const CashTableFooter = () => {
  const { dailyCashSummaryTotalObj } = useSelector((state) => state.ReportsSlice);
  console.log({ dailyCashSummaryTotalObj });

  return (
    <>
      <Box sx={calcWrapper}>
        {dailyCashSummaryTotalObj?.map((item, index) => (
          <Box className="calclbl" key={index}>
            <Box
              sx={{
                textTransform: 'capitalize',
              }}
            >
              {item?.mode || ''}
            </Box>
            <Box className="calcvalue">{fNumber(item?.amount) || 0}</Box>
          </Box>
        ))}
      </Box>
    </>
  );
};

export default CashTableFooter;

// {Object?.keys(dailyCashSummaryTotalObj)?.map((key, index) => (
//   <Box className="calclbl" key={index}>
//     <Box
//       sx={{
//         textTransform: 'capitalize',
//       }}
//     >{`${key !== 'null' ? key : 'No Payment Method'} Total`}</Box>
//     <Box className="calcvalue">{fNumber(dailyCashSummaryTotalObj[key]) || 0}</Box>
//   </Box>
// ))}
