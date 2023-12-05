import { Box } from '@mui/material';
import React from 'react';
import { useState } from 'react';
import { useEffect } from 'react';
import { getFixedAmount } from 'src/constants/helper';
import { calcWrapper } from 'src/features/billing/create-invoice/cash-create/CreateCashInvoice';

const AgingRptFooter = ({ tableData, titles }) => {
  const [newValue, setNewValue] = useState([]);
  const [totalSum, setTotalSum] = useState(0);

  function sum(arrays) {
    return arrays.reduce((acc, array) => acc.map((sum, i) => sum + array[i]), new Array(arrays[0].length).fill(0));
  }

  useEffect(() => {
    var getagingArrs = [];
    tableData?.map((item) => {
      getagingArrs.push(item?.ageign_data);
    });
    if (getagingArrs?.length !== 0) {
      const result = sum(getagingArrs);
      let sumValue = result?.reduce(function (a, b) {
        return a + b;
      });
      setTotalSum(sumValue);
      setNewValue(result);
    } else {
      const result = 0;
      setNewValue(result);
    }
  }, [tableData]);

  return (
    <>
      <Box sx={calcWrapper}>
        {titles?.slice(2, titles?.length - 1)?.map((item, index) => (
          <Box className="calclbl">
            <Box>{item}</Box>
            <Box className="calcvalue">{getFixedAmount(newValue[index]) || 0}</Box>
          </Box>
        ))}
        <Box className="calclbl">
          <Box>Total</Box>
          <Box className="calcvalue">{getFixedAmount(totalSum) || 0}</Box>
        </Box>
      </Box>
    </>
  );
};

export default AgingRptFooter;
