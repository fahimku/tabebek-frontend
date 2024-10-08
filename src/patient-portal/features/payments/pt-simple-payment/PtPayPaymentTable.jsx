import { Box, Grid } from '@mui/material';
import { t } from 'i18next';
import React, { useMemo, useState } from 'react';
import { shallowEqual, useDispatch } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import { StyledDataTable, tableInputStyle } from 'src/services/shared/sharedStyle';
import { fNumber } from 'src/utils/formatNumber';

const PtPayPaymentTable = ({ data }) => {
  const tableColums = [
    {
      name: 'No',
      sortable: false,
      omit: false,
      width: '7rem',
      selector: (row) => `REC - ${row?.connection?.receipt_information?.receipt_number}` || '-',
    },
    {
      name: 'Desc.',
      sortable: false,
      omit: false,

      selector: (row) => `SO - ${row?.connection?.service_order_information?.order_number}` || '-',
    },
    {
      name: 'Outstanding',
      sortable: false,
      omit: false,
      selector: (row) => row?.connection?.unallocated_amount || 0,
    },
    {
      name: 'Allocated',
      sortable: false,
      omit: false,
      cell: (row) => row?.paid_amount || 0,
    },
  ];

  return (
    <>
      <Grid item xs={12} md={6}>
        <MuiTextField
          name="receipt_amount"
          inputValue={data?.receipt_amount || ''}
          label={t('Paid Amount (SAR)')}
          type="number"
          disabled
        />
      </Grid>
      <Grid item xs={12}>
        <Box sx={tableInputStyle}>
          <StyledDataTable
            columns={tableColums}
            data={data?.pay_receipts || []}
            direction="auto"
            responsive
            subHeaderAlign="right"
            subHeaderWrap
            fixedHeader
            pointerOnHover
          />
        </Box>
      </Grid>
      <Grid item xs={12} md={6} lg={8} xl={9}></Grid>
      <Grid item xs={12} md={6} lg={4} xl={3}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <MuiTextField label="Total Allocated Amount" disabled inputValue={fNumber(data?.allocated_amount || 0)} />
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};

export default PtPayPaymentTable;
