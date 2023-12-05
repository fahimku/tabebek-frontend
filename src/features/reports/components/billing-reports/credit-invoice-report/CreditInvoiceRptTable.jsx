import React from 'react';
import DataTable from 'react-data-table-component';
import { getDateFormate, getFixedAmount } from 'src/constants/helper';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';

const CreditInvoiceRptTable = ({ tableData, filters, loading, totalRows, handlePerRowsChange, handlePageChange }) => {
  const tableColums = [
    {
      name: 'Date',
      sortable: false,
      omit: false,
      selector: (row) => row?.history_date || '-',
    },
    {
      name: 'Patient MRN',
      sortable: false,
      omit: false,
      selector: (row) => row?.patient_information?.patient_mrn || '-',
    },
    {
      name: 'Patient Name',
      sortable: false,
      omit: false,
      selector: (row) => `${row?.patient_information?.first_name || ''} ${row?.patient_information?.family_name || ''}`,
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
      name: 'Branch',
      sortable: false,
      omit: false,
      selector: (row) => row?.business_unit_information?.name || '-',
    },
    {
      name: 'Credit Company',
      sortable: false,
      omit: false,
      selector: (row) => row?.credit_company_information?.name || '-',
    },
    {
      name: 'Invoice Number',
      sortable: false,
      omit: false,
      selector: (row) => row?.performa_number || '-',
    },
    {
      name: 'Net Amt.',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.net_amount) || '-',
    },
    {
      name: 'VAT Amt.',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.vat_amount) || '-',
    },
    {
      name: 'Created By',
      sortable: false,
      omit: false,
      selector: (row) => row?.added_by_information?.name || '-',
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

export default CreditInvoiceRptTable;
