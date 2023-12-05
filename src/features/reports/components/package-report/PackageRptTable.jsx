import { Tooltip } from '@mui/material';
import React from 'react';
import DataTable from 'react-data-table-component';
import { getDateFormate } from 'src/constants/helper';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';

const PackageRptTable = ({ tableData, filters, loading, totalRows, handlePerRowsChange, handlePageChange }) => {
  //   const patientInfo = (row) => JSON.parse(row?.invoice_information?.patient_info);
  // const specialityInfo = (row) => JSON.parse(row?.invoice_information?.speciality_info);
  // const insuranceInfo = (row) => JSON.parse(row?.invoice_information?.insurance_info);
  //   const policyInfo = (row) => JSON.parse(row?.invoice_information?.policy_info);

  const tableColums = [
    {
      name: 'Date',
      sortable: false,
      omit: false,
      selector: (row) => getDateFormate(new Date(row?.invoice_date)) || '-',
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
      name: 'Nationality',
      sortable: false,
      omit: false,
      selector: (row) => row?.patient_information?.country_name || '-',
    },
    {
      name: 'Branch',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={row?.business_unit_information?.name}>
          <span>{row?.business_unit_information?.name || '-'}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Invoice Number',
      sortable: false,
      omit: false,
      selector: (row) =>
        row?.branch_invoice_information?.invoice_number
          ? row?.branch_invoice_information?.invoice_number
          : row?.branch_invoice_information?.performa_number || '-',
    },
    {
      name: 'Service/Package Code',
      sortable: false,
      omit: false,
      selector: (row) => row?.service_code || '-',
    },
    {
      name: 'Service/Package Desc.(english)',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={row?.service_description_english}>
          <span>{row?.service_description_english || '-'}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Service/Package Desc.(arabic)',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={row?.service_description_arabic}>
          <span>{row?.service_description_arabic || '-'}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Qty',
      sortable: false,
      omit: false,
      selector: (row) => row?.quantity || 0,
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
    // {
    //   name: 'Net Qty',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.payment_transaction_id || '-',
    // },
    {
      name: 'Next Appt. Date',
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
      selector: (row) => row?.invoice_information?.created_by || '-',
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

export default PackageRptTable;
