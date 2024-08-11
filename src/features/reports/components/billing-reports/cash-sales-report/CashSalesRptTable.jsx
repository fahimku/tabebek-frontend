import React from 'react';
import DataTable from 'react-data-table-component';
import { getDateFormate, getFixedAmount } from 'src/constants/helper';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';

const CashSalesRptTable = ({ tableData, filters, loading, totalRows, handlePerRowsChange, handlePageChange }) => {
  //   const patientInfo = (row) => JSON.parse(row?.invoice_information?.patient_info);
  // const specialityInfo = (row) => JSON.parse(row?.invoice_information?.speciality_info);
  // const insuranceInfo = (row) => JSON.parse(row?.invoice_information?.insurance_info);
  //   const policyInfo = (row) => JSON.parse(row?.invoice_information?.policy_info);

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
      selector: (row) => row?.staff_information?.name || '-',
    },
    {
      name: 'Branch',
      sortable: false,
      omit: false,
      selector: (row) => row?.business_unit_information?.name || '-',
    },
    {
      name: 'Invoice Number',
      sortable: false,
      omit: false,
      selector: (row) => row?.invoice_number || '-',
    },
    {
      name: 'Amount',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.co_insurance) || '-',
    },
    {
      name: 'VAT',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.vat_on_co_insurance) || '-',
    },
    {
      name: 'Total',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.net_amount) || '-',
    },
    {
      name: 'Paid',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.receipt_amount) || '-',
    },
    {
      name: 'Created By',
      sortable: false,
      omit: false,
      selector: (row) => row?.created_information?.name || '-',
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

export default CashSalesRptTable;
