import React from 'react';
import DataTable from 'react-data-table-component';
import { getDateFormate, getFixedAmount } from 'src/constants/helper';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';

const InsuranceSalesRptTable = ({ tableData, filters, loading, totalRows, handlePerRowsChange, handlePageChange }) => {
  const insInfo = (row) => JSON.parse(row?.invoice_log_information?.insurance_info);

  const tableColums = [
    {
      name: 'Date',
      sortable: false,
      omit: false,
      selector: (row) => row?.invoice_date || '-',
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
      name: 'Specialist / Doctor Name',
      sortable: false,
      omit: false,
      selector: (row) => row?.invoice_log_information?.practitioner_info || '-',
    },
    {
      name: 'Branch',
      sortable: false,
      omit: false,
      selector: (row) => row?.business_unit_information?.name || '-',
    },
    {
      name: 'Insurance Company',
      sortable: false,
      omit: false,
      selector: (row) => insInfo(row)?.name || '-',
    },
    {
      name: 'Invoice No.',
      sortable: false,
      omit: false,
      selector: (row) => row?.performa_number || '-',
    },
    {
      name: 'Net Amt.',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.insurance_receivable) || '-',
    },
    {
      name: 'VAT Amt.',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.vat_on_insurance_receivable) || '-',
    },
    {
      name: 'Total Amt.',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.net_insurance_receivable) || '-',
    },
    {
      name: 'Paid',
      sortable: false,
      omit: false,
      selector: (row) => 0,
    },
    {
      name: 'Created By',
      sortable: false,
      omit: false,
      selector: (row) => row?.invoice_log_information?.created_by || '-',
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
        fixedHeaderScrollHeight="75vh"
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

export default InsuranceSalesRptTable;
