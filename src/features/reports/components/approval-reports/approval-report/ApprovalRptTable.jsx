import { Tooltip } from '@mui/material';
import React from 'react';
import DataTable from 'react-data-table-component';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';

const ApprovalRptTable = ({ tableData, filters, loading, totalRows, handlePerRowsChange, handlePageChange }) => {
  const insInfo = (row) => JSON.parse(row?.invoice_information?.insurance_info);
  const policyInfo = (row) => JSON.parse(row?.invoice_information?.policy_info);
  const tableColums = [
    {
      name: 'Approval Date',
      sortable: false,
      omit: false,
      selector: (row) => row?.approval_date || '-',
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
      name: 'Insurance Company',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={insInfo(row)?.name}>
          <span>{insInfo(row)?.name}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Policy Holder',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={policyInfo(row)?.policy_holder_name}>
          <span>{policyInfo(row)?.policy_holder_name}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Policy No.',
      sortable: false,
      omit: false,
      selector: (row) => policyInfo(row)?.policy_number || '-',
    },
    {
      name: 'Approval No.',
      sortable: false,
      omit: false,
      selector: (row) => row?.approval_no || '-',
    },
    {
      name: 'Invoice No.',
      sortable: false,
      omit: false,
      selector: (row) => row?.performa_number || '-',
    },
    {
      name: 'Service/Package Code',
      sortable: false,
      omit: false,
      selector: (row) => row?.service_code || '-',
    },
    {
      name: 'Service/Package Desc.(Eng)',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={row?.service_description_english}>
          <span>{row?.service_description_english}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Service/Package Desc.(arabic)',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={row?.service_description_arabic}>
          <span>{row?.service_description_arabic}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Approval Qty',
      sortable: false,
      omit: false,
      selector: (row) => row?.approved_qty || 0,
    },
    {
      name: 'Number Of Session',
      sortable: false,
      omit: false,
      selector: (row) => row?.no_of_session || 0,
    },
    {
      name: 'Consumed Qty',
      sortable: false,
      omit: false,
      selector: (row) => row?.consumed_qty || 0,
    },
    {
      name: 'Net Qty',
      sortable: false,
      omit: false,
      selector: (row) => parseInt(row?.approved_qty) + parseInt(row?.consumed_qty) || 0,
    },
    {
      name: 'next Appt. Date',
      sortable: false,
      omit: false,
      selector: (row) => row?.next_appointment_date || '-',
    },
    {
      name: 'Last Appt. Date',
      sortable: false,
      omit: false,
      selector: (row) => row?.last_appointment_date || '-',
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

export default ApprovalRptTable;
