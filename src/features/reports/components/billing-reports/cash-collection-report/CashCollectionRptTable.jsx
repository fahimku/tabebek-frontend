import { Tooltip } from '@mui/material';
import React from 'react';
import DataTable from 'react-data-table-component';
import { getDateFormate, getFixedAmount } from 'src/constants/helper';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';

const CashCollectionRptTable = ({ tableData, filters, loading, totalRows, handlePerRowsChange, handlePageChange }) => {
  //   const patientInfo = (row) => JSON.parse(row?.invoice_information?.patient_info);
  // const specialityInfo = (row) => JSON.parse(row?.invoice_information?.speciality_info);
  // const insuranceInfo = (row) => JSON.parse(row?.invoice_information?.insurance_info);
  //   const policyInfo = (row) => JSON.parse(row?.invoice_information?.policy_info);

  const tableColums = [
    {
      name: 'Date',
      sortable: false,
      omit: false,
      selector: (row) => (row?.create_date ? getDateFormate(new Date(row?.create_date)) : '-'),
    },
    {
      name: 'Patient',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip
          placement="left"
          title={`${row?.patient_information?.patient_mrn || ''} - ${row?.patient_information?.first_name || ''} ${
            row?.patient_information?.family_name || ''
          }`}
        >
          <span>{`${row?.patient_information?.patient_mrn || ''} - ${row?.patient_information?.first_name || ''} ${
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
      name: 'User Code',
      sortable: false,
      omit: false,
      selector: (row) => row?.created_information?.national_id || '-',
    },
    {
      name: 'User Name',
      sortable: false,
      omit: false,
      selector: (row) => row?.created_information?.name || '-',
    },
    {
      name: 'Bill Type',
      sortable: false,
      omit: false,
      selector: (row) => row?.receipt_type || '-',
    },
    {
      name: 'Invoice Number',
      sortable: false,
      omit: false,
      selector: (row) => row?.invoice_information?.invoice_number || '-',
    },
    {
      name: 'Receipt No.',
      sortable: false,
      omit: false,
      selector: (row) => row?.receipt_number || '-',
    },
    {
      name: 'Credit Applied',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.advance_amount) || '-',
    },
    {
      name: 'Receipt Type',
      sortable: false,
      omit: false,
      selector: (row) => row?.receipt_type,
    },
    {
      name: 'Advance Amt.',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.advance_amount),
    },
    {
      name: 'Receipt Amt.',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.paid_amount) || '-',
    },
    {
      name: 'Net Receipt',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.advance_amount + row?.paid_amount) || '-',
    },
    {
      name: 'Payment Method',
      sortable: false,
      omit: false,
      selector: (row) => row?.payment_method || '-',
    },
    {
      name: 'Reference',
      sortable: false,
      omit: false,
      selector: (row) => row?.payment_transaction_id || '-',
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

export default CashCollectionRptTable;
