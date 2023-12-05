import { Tooltip } from '@mui/material';
import React from 'react';
import DataTable from 'react-data-table-component';
import { getFixedAmount } from 'src/constants/helper';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';

const ApprovalSaleRptTable = ({ tableData, filters, loading, totalRows, handlePerRowsChange, handlePageChange }) => {
  const tableColums = [
    {
      name: 'Date',
      sortable: false,
      omit: false,
      selector: (row) => row?.approval_date,
    },
    {
      name: 'Patient Name',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip
          placement="left"
          title={`${row?.patient_information?.patient_mrn} - ${row?.patient_information?.first_name || ''} ${
            row?.patient_information?.family_name || ''
          }`}
        >
          <span>{`${row?.patient_information?.patient_mrn} - ${row?.patient_information?.first_name || ''} ${
            row?.patient_information?.family_name || ''
          }`}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Patient ID',
      sortable: false,
      omit: false,
      selector: (row) => row?.patient_information?.iqama_id_no || '-',
    },
    {
      name: 'Nationality',
      sortable: false,
      omit: false,
      selector: (row) => row?.patient_information?.country_name || '-',
    },
    {
      name: 'Invoice No.',
      sortable: false,
      omit: false,
      selector: (row) => row?.performa_number || '-',
    },
    {
      name: 'Approval no.',
      sortable: false,
      omit: false,
      selector: (row) => row?.approval_no || '-',
    },
    {
      name: 'Approval Branch',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={row?.approval_branch}>
          <span>{row?.approval_branch}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Billed Branch',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={row?.billed_branch}>
          <span>{row?.billed_branch}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Bulk Appt. Branch',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={row?.bulk_appt_branch}>
          <span>{row?.bulk_appt_branch}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Net Amt.',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.net_amount) || 0,
    },
  ];

  return (
    <>
      <DataTable
        title={filters}
        columns={tableColums}
        data={tableData}
        pagination
        paginationComponent={CustomTablePagination}
        progressPending={loading}
        progressComponent={<LinearIndeterminate />}
        paginationServer
        paginationTotalRows={totalRows}
        onChangeRowsPerPage={handlePerRowsChange}
        onChangePage={handlePageChange}
        direction="auto"
        fixedHeaderScrollHeight="600px"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        pointerOnHover
        customStyles={customStyles}
      />
    </>
  );
};

export default ApprovalSaleRptTable;
