import { Tooltip } from '@mui/material';
import React from 'react';
import DataTable from 'react-data-table-component';
import { getDateFormate, getToday } from 'src/constants/helper';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';

const AppointmentReportTable = ({ tableData, filters, loading, totalRows, handlePerRowsChange, handlePageChange }) => {
  //   const buInfo = (row) => JSON.parse(row?.invoice_information?.business_unit_info);
  //   const insuranceInfo = (row) => JSON.parse(row?.invoice_information?.insurance_info);
  //   const creditInfo = (row) => JSON.parse(row?.invoice_information?.credit_info);

  const tableColums = [
    {
      name: 'Date',
      sortable: false,
      omit: false,
      selector: (row) => row?.appointment_create_date?.split(' ')[0] || '-',
    },
    {
      name: 'Patient Name',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={`${row?.patient_mrn} - ${row?.patient_name || ''}`}>
          <span>{`${row?.patient_mrn} - ${row?.patient_name || ''} `}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Doctor',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={row?.doctor_name}>
          <span>{row?.doctor_name}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Speciality',
      sortable: false,
      omit: false,
      selector: (row) => row?.speciality || 0,
    },
    {
      name: 'Sub Speciality',
      sortable: false,
      omit: false,
      selector: (row) => row?.sub_speciality || '-',
    },
    {
      name: 'appt. date',
      sortable: false,
      omit: false,
      selector: (row) => row?.appointment_date || '-',
    },
    {
      name: 'appt. time',
      sortable: false,
      omit: false,
      selector: (row) => row?.start_time || '-',
    },
    {
      name: 'status time',
      sortable: false,
      omit: false,
      selector: (row) => row?.appointment_status || '-',
    },
    {
      name: 'cancelled time',
      sortable: false,
      omit: false,
      selector: (row) => row?.cancelled_time || '-',
    },
    {
      name: 'cancel reason',
      sortable: false,
      omit: false,
      selector: (row) => row?.cancel_reason || '-',
    },
    {
      name: 'delete date',
      sortable: false,
      omit: false,
      selector: (row) => row?.deleted_date || '-',
    },
    {
      name: 'delete reason',
      sortable: false,
      omit: false,
      selector: (row) => row?.delete_reason || '-',
    },
    {
      name: 'delete comment',
      sortable: false,
      omit: false,
      selector: (row) => row?.delete_comments || '-',
    },
    {
      name: 'Created By',
      sortable: false,
      omit: false,
      selector: (row) => row?.created_by_name || '-',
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

export default AppointmentReportTable;
