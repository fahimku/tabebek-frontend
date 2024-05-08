import { Box, IconButton, Tooltip } from '@mui/material';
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
import { useNavigate } from 'react-router-dom';
import { PatientApptStatus } from '../appointment-daily-report/AppointmenDailyReportTable';

const AppointmentCancellationTable = ({
  tableData,
  filters,
  loading,
  totalRows,
  handlePerRowsChange,
  handlePageChange,
}) => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);
  //   const buInfo = (row) => JSON.parse(row?.invoice_information?.business_unit_info);
  //   const insuranceInfo = (row) => JSON.parse(row?.invoice_information?.insurance_info);
  //   const creditInfo = (row) => JSON.parse(row?.invoice_information?.credit_info);

  const tableColums = [
    {
      name: 'Appointment ID',
      sortable: false,
      omit: false,
      selector: (row) => row?.appointment_id || '-',
    },
    {
      name: 'Patient Name',
      sortable: false,
      omit: false,
      minWidth: '8rem',
      cell: (row) => {
        const iValue = (
          <Box
            className="styledLink"
            onClick={() => {
              navigate(`/patient/update/${row?.patient_id}`);
            }}
          >
            {` ${row?.patient_mrn || ''} - ${row?.first_name || ''} ${row?.middle_name || ''} ${row?.family_name || ''} `}
          </Box>
        );
        return (
          <Tooltip title="Go to file">
            <CustomTableCell value={iValue} />
          </Tooltip>
        );
      },
      // cell: (row) => <CustomTableCell value={` ${row?.first_name} ${row?.middle_name} ${row?.family_name}`} />,
      selector: (row) => (
        <Tooltip placement="left" title={` ${row?.first_name || ''} ${row?.family_name || ''}`}>
          <span>{` ${row?.first_name || ''} ${row?.family_name || ''}`}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Appointment Type',
      sortable: false,
      omit: false,
      selector: (row) => row?.appointment_type || '-',
    },
    {
      name: 'Duration',
      sortable: false,
      omit: false,
      selector: (row) => row?.duration || '-',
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
      minWidth: '9rem',
      cell: (row) => <CustomTableCell value={row?.speciality_information?.speciality_name} />,
      selector: (row) => row?.speciality_information?.speciality,
    },
    {
      name: 'Sub Speciality',
      sortable: false,
      omit: false,
      minWidth: '9rem',
      cell: (row) => <CustomTableCell value={row?.speciality_information?.sub_speciality} />,
      selector: (row) => row?.speciality_information?.sub_speciality,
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
      name: 'Service Type',
      sortable: false,
      omit: false,
      minWidth: '10rem',
      selector: (row) => row?.service_type || '-',
    },
    {
      name: 'Cancelled By',
      sortable: false,
      omit: false,
      minWidth: '8rem',
      selector: (row) => row?.cancellation_information?.cancelled_by,
    },

    {
      name: 'Cancelled Date',
      sortable: false,
      omit: false,
      minWidth: '8rem',
      selector: (row) => {
        return moment(row?.cancellation_information?.cancel_date).format('DD-MM-YYYY');
        // row?.cancellation_information?.cancel_date.split(' ')[0];
      },
    },
    {
      name: 'Cancelled Reason',
      sortable: false,
      omit: false,
      minWidth: '8rem',
      cell: (row) => <CustomTableCell value={row?.cancellation_information?.reason || '-'} />,
      selector: (row) => row?.cancellation_information?.reason || '-',
    },
    {
      name: 'Cancelled Comment',
      sortable: false,
      omit: false,
      minWidth: '10rem',
      cell: (row) => <CustomTableCell value={row?.cancellation_information?.comment || '-'} />,
      selector: (row) => row?.cancellation_information?.comment || '-',
    },
    // {
    //   name: 'Cancelled By',
    //   sortable: false,
    //   omit: false,
    //   minWidth: '5rem',
    //   cell: (row) => <CustomTableCell value={row?.cancel_information?.name} />,
    //   selector: (row) => row?.cancel_information?.name || '-',
    // },
    // {
    //   name: 'Created By',
    //   sortable: false,
    //   omit: false,
    //   minWidth: '5rem',
    //   cell: (row) => <CustomTableCell value={row?.created_by_name} />,
    //   selector: (row) => row?.created_by_name || '-',
    // },
    // {
    //   name: 'Invoiced',
    //   sortable: false,
    //   omit: false,
    //   minWidth: '5rem',
    //   cell: (row) => (row?.invoice_status ? 'YES' : 'NO'),
    //   selector: (row) => (row?.invoice_status ? 'YES' : 'NO') || '-',
    // },
    {
      name: 'Status',
      sortable: false,
      omit: false,
      selector: (row) => row?.appointment_status || '-',
      cell: (row) => <PatientApptStatus row={row} />,
    },
    {
      name: 'Created By',
      sortable: false,
      omit: false,
      selector: (row) => row?.created_by || '-',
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
      <Box pb={3}>{filters}</Box>

      <DataTable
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

export default AppointmentCancellationTable;
