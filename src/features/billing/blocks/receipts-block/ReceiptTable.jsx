import React from 'react';
import DataTable from 'react-data-table-component';
import { getDateFormate, getFixedAmount } from 'src/constants/helper';
import { Box, Chip, Stack, Tooltip } from '@mui/material';
import { LinearIndeterminate, customStyles } from '../invoice-blocks/invoice-table/InvoiceTable';
import CustomTablePagination from '../invoice-blocks/invoice-table/CustomTablePagination';
import ReceiptTableAction from './ReceiptTableAction';
import ReceiptTableAccordion from './ReceiptTableAccordion';

export const receiptStatus = (status) => (
  <Stack
    direction="row"
    spacing={1}
    sx={{
      '.MuiChip-root': {
        color: status === 'Approved' ? 'rgb(17, 141, 87)' : 'rgb(99, 115, 129)',
        backgroundColor: status === 'Approved' ? 'rgba(34, 197, 94, 0.16)' : 'rgba(145, 158, 171, 0.16)',
        fontWeight: 600,
        borderRadius: '5px',
        height: '25px',
        '.MuiChip-label': {
          paddingLeft: '7px',
          paddingRight: '7px',
        },
      },
    }}
  >
    <Chip label={status} />
  </Stack>
);

const ReceiptTable = ({ tableData, filters, loading, totalRows, fetchList, handlePerRowsChange, handlePageChange }) => {
  const tableColums = [
    {
      name: 'Date',
      sortable: false,
      omit: false,
      width: '10%',
      selector: (row) => (row?.create_date ? getDateFormate(new Date(row?.create_date)) : ''),
    },
    {
      name: 'Receipt',
      sortable: false,
      omit: false,
      selector: (row) => (row?.receipt_status === 'Approved' ? row?.receipt_number : row?.draft_number || '-'),
    },
    {
      name: 'Patient',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip
          placement="left"
          title={`${row?.patient_information?.patient_mrn || '-'} - ${row?.patient_information?.first_name || ''} ${
            row?.patient_information?.family_name || ''
          } `}
        >
          <span>
            {`${row?.patient_information?.patient_mrn || '-'} - ${row?.patient_information?.first_name || ''} ${
              row?.patient_information?.family_name || ''
            } `}
          </span>
        </Tooltip>
      ),
      fixed: true,
    },
    {
      name: 'Customer',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={row?.customer_information?.name || ''}>
          <span>{row?.customer_information?.name}</span>
        </Tooltip>
      ),
      fixed: true,
    },
    {
      name: 'Advance Amt.',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.advance_amount) || 0,
      fixed: true,
    },
    {
      name: 'Receipt Amt.',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.receipt_amount) || 0,
      style: {
        minWidth: '0 !important',
      },
    },
    {
      name: 'Payment Method',
      sortable: false,
      omit: false,
      selector: (row) => row?.payment_method || '-',
      style: {
        minWidth: '0 !important',
      },
    },
    {
      name: 'Reference No.',
      sortable: false,
      omit: false,
      selector: (row) => row?.payment_transaction_id || '-',
      style: {
        minWidth: '0 !important',
      },
    },
    {
      name: 'Receipt Type',
      sortable: false,
      omit: false,
      selector: (row) => (row?.create_advance_receipt ? 'Advance Receipt' : 'Receipt' || '-'),
      style: {
        minWidth: '0 !important',
      },
    },
    {
      name: 'Status',
      sortable: false,
      omit: false,
      cell: (row) => receiptStatus(row?.receipt_status) || '',
      // selector: (row) => row?.receipt_status || '-',
      style: {
        minWidth: '0 !important',
      },
    },
    {
      name: 'Action',
      sortable: false,
      omit: false,
      cell: (row) => <ReceiptTableAction row={row} fetchList={fetchList} />,
      style: {
        minWidth: '0 !important',
      },
    },
  ];

  const ExpandedComponent = ({ data }) => <ReceiptTableAccordion selectedItem={data} />;

  return (
    <>
      <DataTable
        title={filters}
        columns={tableColums}
        data={tableData}
        pagination
        paginationServer
        paginationTotalRows={totalRows}
        paginationComponent={CustomTablePagination}
        progressPending={loading}
        progressComponent={<LinearIndeterminate />}
        onChangeRowsPerPage={handlePerRowsChange}
        onChangePage={handlePageChange}
        //  defaultSortFieldId={1}
        direction="auto"
        fixedHeaderScrollHeight="600px"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        expandableRows
        expandableRowsComponent={ExpandedComponent}
        pointerOnHover
        customStyles={customStyles}
      />
    </>
  );
};

export default ReceiptTable;
