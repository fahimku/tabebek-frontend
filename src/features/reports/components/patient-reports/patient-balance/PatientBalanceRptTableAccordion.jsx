import { Box } from '@mui/material';
import moment from 'moment';
import React from 'react';
import { getFixedAmount } from 'src/constants/helper';
import { StyledDataTable } from 'src/services/shared/sharedStyle';

const PatientBalanceRptTableAccordion = ({ selectedItem }) => {
  const tableColums = [
    {
      name: 'Invoice No.',
      sortable: false,
      omit: false,
      selector: (row) => (row?.invoice_number && `INV - ${row?.invoice_number || ''}`) || '-',
    },
    {
      name: 'Invoice Date',
      sortable: false,
      omit: false,
      selector: (row) => (row?.invoice_date && moment(row?.invoice_date).format('DD-MM-YYYY')) || '-',
    },
    {
      name: 'Receipt Amt.',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount((row?.credit_applied || 0) + (row?.receipt_amount || 0)) || 0,
    },
    {
      name: 'Pending Amt.',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.pending_amount) || 0,
    },
    {
      name: 'Net Amt.',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.net_amount) || 0,
    },
  ];

  return (
    <Box
      sx={{
        margin: '1rem',
        border: (t) => `1px solid ${t.palette.grey.light}`,
        borderRadius: '10px',
      }}
    >
      <StyledDataTable
        columns={tableColums}
        data={selectedItem?.innerArr}
        direction="auto"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        pointerOnHover
      />
    </Box>
  );
};

export default PatientBalanceRptTableAccordion;
