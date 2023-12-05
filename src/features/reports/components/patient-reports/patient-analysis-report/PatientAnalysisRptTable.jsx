import React from 'react';
import DataTable from 'react-data-table-component';
import { getDateFormate, getFixedAmount } from 'src/constants/helper';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';

const PatientAnalysisRptTable = ({ tableData, filters, loading, totalRows, handlePerRowsChange, handlePageChange }) => {
  //   const patientInfo = (row) => JSON.parse(row?.invoice_information?.patient_info);
  // const specialityInfo = (row) => JSON.parse(row?.invoice_information?.speciality_info);
  // const insuranceInfo = (row) => JSON.parse(row?.invoice_information?.insurance_info);
  //   const policyInfo = (row) => JSON.parse(row?.invoice_information?.policy_info);

  const tableColums = [
    {
      name: 'Patient Name',
      sortable: false,
      omit: false,
      selector: (row) => `${row?.patient_name || ''} ${row?.family_name || ''}`,
    },
    {
      name: 'Patient MRN',
      sortable: false,
      omit: false,
      selector: (row) => row?.patient_mrn || '-',
    },
    {
      name: 'Gender',
      sortable: false,
      omit: false,
      selector: (row) => row?.gender || '-',
    },
    {
      name: 'Mobile',
      sortable: false,
      omit: false,
      selector: (row) => row?.phone || '-',
    },
    {
      name: 'Email',
      sortable: false,
      omit: false,
      selector: (row) => row?.email || '-',
    },
    {
      name: 'Location',
      sortable: false,
      omit: false,
      selector: (row) => row?.location || '-',
    },
    {
      name: 'Date Created',
      sortable: false,
      omit: false,
      selector: (row) => row?.date_created || '-',
    },
    {
      name: 'Last Visit',
      sortable: false,
      omit: false,
      selector: (row) => row?.last_visit || '-',
    },
    {
      name: 'Last Service Code',
      sortable: false,
      omit: false,
      selector: (row) => row?.service_code || '-',
    },
    {
      name: 'Last Service Desc.',
      sortable: false,
      omit: false,
      selector: (row) => row?.service_description || '-',
    },
    {
      name: 'Last Package Code',
      sortable: false,
      omit: false,
      selector: (row) => row?.package_service_code || '-',
    },
    {
      name: 'Last Package Desc.',
      sortable: false,
      omit: false,
      selector: (row) => row?.package_service_description || '-',
    },
    {
      name: 'Last Doctor',
      sortable: false,
      omit: false,
      selector: (row) => row?.doctor_name || '-',
    },
    {
      name: 'Last Invoice',
      sortable: false,
      omit: false,
      selector: (row) => row?.invoice_number || '-',
    },
    {
      name: 'Last Payment',
      sortable: false,
      omit: false,
      selector: (row) => row?.last_payment || '-',
    },
    {
      name: 'Last Status',
      sortable: false,
      omit: false,
      selector: (row) => row?.last_status || '-',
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

export default PatientAnalysisRptTable;
