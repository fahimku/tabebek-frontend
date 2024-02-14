import { IconButton, Tooltip } from '@mui/material';
import moment from 'moment';
import React, { useState } from 'react';
import DataTable from 'react-data-table-component';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { fTimeString } from 'src/utils/formatTime';
import SettingsIcon from '@mui/icons-material/Settings';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';

const AppointmentReportTable = ({ tableData, filters, loading, totalRows, handlePerRowsChange, handlePageChange }) => {
  const [open, setOpen] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);
  //   const buInfo = (row) => JSON.parse(row?.invoice_information?.business_unit_info);
  //   const insuranceInfo = (row) => JSON.parse(row?.invoice_information?.insurance_info);
  //   const creditInfo = (row) => JSON.parse(row?.invoice_information?.credit_info);

  const tableColums = [
    {
      name: 'Date',
      sortable: false,
      omit: false,
      selector: (row) =>
        (row?.appointment_create_date && moment(row?.appointment_create_date).format('DD-MM-YYYY')) || '-',
    },
    {
      name: 'Patient Name',
      sortable: false,
      omit: false,
      minWidth: '8rem',
      cell: (row) => (
        <CustomTableCell
          value={`${row?.patient_mrn || ''} - ${row?.first_name} ${row?.middle_name} ${row?.family_name}`}
        />
      ),
      selector: (row) => (
        <Tooltip
          placement="left"
          title={`${row?.patient_mrn || ''} - ${row?.first_name || ''} ${row?.family_name || ''}`}
        >
          <span>{`${row?.patient_mrn || ''} - ${row?.first_name || ''} ${row?.family_name || ''}`}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Doctor',
      sortable: false,
      omit: false,
      minWidth: '4rem',
      cell: (row) => <CustomTableCell value={row?.doctor_name} />,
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
      minWidth: '5rem',
      cell: (row) => <CustomTableCell value={row?.speciality} />,
      selector: (row) => row?.speciality || 0,
    },
    {
      name: 'Sub Speciality',
      sortable: false,
      omit: false,
      minWidth: '8rem',
      cell: (row) => <CustomTableCell value={row?.doctor_name} />,
      selector: (row) => row?.sub_speciality || '-',
    },
    {
      name: 'Appointment Date',
      sortable: false,
      omit: false,
      minWidth: '9rem',
      selector: (row) => moment(row?.appointment_date).format('DD-MM-YYYY') || '-',
    },
    {
      name: 'Appointment Time',
      sortable: false,
      omit: false,
      minWidth: '10rem',
      selector: (row) => fTimeString(row?.start_time) || '-',
    },
    {
      name: 'Cancelled Time',
      sortable: false,
      omit: false,
      minWidth: '8rem',
      selector: (row) => row?.cancelled_time || '-',
    },
    {
      name: 'Cancel Reason',
      sortable: false,
      omit: false,
      minWidth: '5rem',
      cell: (row) => <CustomTableCell value={row?.cancel_reason || '-'} />,
      selector: (row) => row?.cancel_reason || '-',
    },
    {
      name: 'Delete Date',
      sortable: false,
      omit: false,
      minWidth: '5rem',
      selector: (row) => moment(row?.deleted_at).format('DD-MM-YYYY') || '-',
    },
    {
      name: 'Delete Reason',
      sortable: false,
      omit: false,
      minWidth: '5rem',
      cell: (row) => <CustomTableCell value={row?.delete_reason || '-'} />,
      selector: (row) => row?.delete_reason || '-',
    },
    {
      name: 'Delete Comment',
      sortable: false,
      omit: false,
      minWidth: '9rem',
      cell: (row) => <CustomTableCell value={row?.delete_comments || '-'} />,
      selector: (row) => row?.delete_comments || '-',
    },
    {
      name: 'Status',
      sortable: false,
      omit: false,
      selector: (row) => row?.appointment_status || '-',
    },
    {
      name: 'Created By',
      sortable: false,
      omit: false,
      minWidth: '5rem',
      cell: (row) => <CustomTableCell value={row?.created_by_name} />,
      selector: (row) => row?.created_by_name || '-',
    },
    {
      name: (
        <>
          <IconButton
            onClick={() => {
              setOpen(!open);
            }}
          >
            <SettingsIcon />
          </IconButton>
        </>
      ),
      cell: (row, index) => <></>,
      maxWidth: '0',
    },
  ];

  const visibleColumns = tableColums.filter((column) => !omittedColumns?.includes(column?.name));
  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

  return (
    <>
      <DataTable
        title={filters}
        columns={visibleColumns}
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
      <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColums}
        omittedColumns={omittedColumns}
        preDisabled={[
          'Date',
          'Patient Name',
          'Doctor',
          'Speciality',
          'Sub Speciality',
          'Appointment Date',
          'Status',
          'Created By',
        ]}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default AppointmentReportTable;
