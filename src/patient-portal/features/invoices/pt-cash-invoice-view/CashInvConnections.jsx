import React, { useRef } from 'react';
import { Box } from '@mui/material';
import { useDispatch } from 'react-redux';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
import { useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';

const CashInvConnections = ({ tableData, viewOnly, handleAdded }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const location = useLocation();
  const { cashInvoiceStatus, ciAdvancePaymentsList, SOInvData, selectedInvServices, isInvLoading, invFooterObj } =
    useSelector((state) => state.CashInvoiceSlice);

  const tableColums = [
    {
      name: 'No.',
      sortable: false,
      omit: false,
      grow: 0,
      selector: (_, index) => index + 1 || '-',
    },
    {
      name: 'Code',
      sortable: false,
      omit: false,
      cell: (row) => row?.from_section,
    },
    {
      name: 'Code',
      sortable: false,
      omit: false,
      cell: (row) => row?.from_section,
    },
    {
      name: 'Code',
      sortable: false,
      omit: false,
      cell: (row) => row?.from_section,
    },
    {
      name: 'Code',
      sortable: false,
      omit: false,
      cell: (row) => row?.from_section,
    },
    {
      name: 'Code',
      sortable: false,
      omit: false,
      cell: (row) => row?.from_section,
    },
  ];

  return (
    <>
      <Box>
        <StyledDataTable
          title=""
          columns={tableColums}
          data={SOInvData?.advance_use || []}
          direction="auto"
          responsive
          subHeaderAlign="right"
          fixedHeader
          noHeader={true}
        />
      </Box>
    </>
  );
};

export default CashInvConnections;
