import { Box, IconButton, Tooltip } from '@mui/material';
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
import moment from 'moment';
import TableAction from './TableAction';
// import { PatientApptStatus } from '../appointment-daily-report/AppointmenDailyReportTable';

const WaitingAppointmentTable = ({
  tableData,
  fetchList,
  setRow,
  filters,
  loading,
  totalRows,
  handlePerRowsChange,
  handlePageChange,
  setShow,
  show,
  setMode,
  mode,
  setValue,
}) => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);

  const handlePkgArr = (row) => {
    var name = [];
    var codeArr = [];
    row?.package_information?.map((i) => {
      name.push(i?.english_description);
      codeArr.push(`Pkg - ${i?.code}`);
    });
    return {
      name,
      codeArr,
    };
  };

  const tableColums = [
    {
      name: 'Practitioner',
      sortable: false,
      omit: false,
      selector: (row) => row?.staff_information?.name || '-',
      cell: (row) => {
        return (
          <Tooltip title="Go to file">
            <CustomTableCell value={row?.staff_information?.name || '-'} />
          </Tooltip>
        );
      },
    },
    {
      name: 'Speciality',
      sortable: false,
      omit: false,
      selector: (row) => row?.speciality_information?.name || '-',
    },
    {
      name: 'Patient Name',
      sortable: false,
      omit: false,
      minWidth: '8rem',
      cell: (row) => {
        const iValue = (
          <Box
          // className="styledLink"
          // onClick={() => {
          //   navigate(`/patient/update/${row?.patient_id}`);
          // }}
          >
            {` ${row?.patient_information?.patient_mrn || ''} - ${row?.patient_information?.first_name || ''} ${
              row?.patient_information?.middle_name || ''
            } ${row?.patient_information?.family_name || ''} `}
          </Box>
        );
        return (
          <Tooltip title="Go to file">
            <CustomTableCell value={iValue} />
          </Tooltip>
        );
      },
      selector: (row) => (
        <Tooltip
          placement="left"
          title={`${row?.patient_information?.first_name || ''} ${row?.patient_information?.family_name || ''}`}
        >
          <span>{`${row?.patient_information?.first_name || ''} ${row?.patient_information?.family_name || ''}`}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Mobile',
      sortable: false,
      omit: false,
      minWidth: '4rem',
      selector: (row) => row?.patient_information?.phone || '-',
    },
    {
      name: 'Appointment Date',
      sortable: false,
      omit: false,
      minWidth: '4rem',
      selector: (row) => moment(row?.appointment_date).format('DD-MM-YYYY') || '-',
    },
    {
      name: 'Class',
      sortable: false,
      omit: false,
      minWidth: '9rem',
      selector: (row) => (row?.class_information && row?.class_information?.id) || '-',
    },
    {
      name: 'Priority',
      sortable: false,
      omit: false,
      minWidth: '9rem',
      selector: (row) => row?.priority,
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
      cell: (row, index) => <TableAction {...{ row, fetchList, setShow, show, setMode, mode, setValue }} />,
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
        preDisabled={['Date', 'Patient Name', 'Doctor', 'Speciality', 'Date', 'Status']}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default WaitingAppointmentTable;
