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
import { PatientApptStatus } from '../appointment-daily-report/AppointmenDailyReportTable';

const AllAppointmenReportTable = ({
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
      name: 'ID',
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
      selector: (row) => (
        <Tooltip placement="left" title={` ${row?.first_name || ''} ${row?.family_name || ''}`}>
          <span>{` ${row?.first_name || ''} ${row?.family_name || ''}`}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Iqama / ID',
      sortable: false,
      omit: false,
      minWidth: '4rem',
      cell: (row) => <CustomTableCell value={row?.iqama_id_no} />,
      selector: (row) => (
        <Tooltip placement="left" title={row?.iqama_id_no}>
          <span>{row?.iqama_id_no}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Practitioner',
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
      name: 'Department',
      sortable: false,
      omit: false,
      minWidth: '9rem',
      cell: (row) => <CustomTableCell value={row?.speciality_information?.speciality_name} />,
      selector: (row) => row?.speciality_information?.speciality_name || '-',
    },
    {
      name: 'Date',
      sortable: false,
      omit: false,
      minWidth: '9rem',
      selector: (row) => moment(row?.appointment_date).format('DD-MM-YYYY') || '-',
    },
    {
      name: 'Time',
      sortable: false,
      omit: false,
      minWidth: '10rem',
      selector: (row) => fTimeString(row?.start_time) || '-',
    },
    {
      name: 'Status',
      sortable: false,
      omit: false,
      selector: (row) => row?.appointment_status || '-',
      cell: (row) => <PatientApptStatus row={row} />,
    },
    {
      name: 'Type',
      sortable: false,
      omit: false,
      selector: (row) => row?.appointment_type || '-',
    },
    {
      name: 'Package Assignment Name',
      sortable: false,
      omit: false,
      minWidth: '13rem',
      cell: (row) => <CustomTableCell value={handlePkgArr(row)?.name} />,
      selector: (row) => handlePkgArr(row)?.name || '-',
    },
    {
      name: 'Package Assignment',
      sortable: false,
      omit: false,
      minWidth: '13rem',
      cell: (row) => <CustomTableCell value={handlePkgArr(row)?.codeArr} />,
      selector: (row) => handlePkgArr(row)?.codeArr || '-',
    },
    {
      name: 'Duration',
      sortable: false,
      omit: false,
      selector: (row) => row?.duration || '-',
    },
    {
      name: 'Created By',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.created_by || ''} />,
      selector: (row) => row?.created_by || '-',
    },
    // {
    //   name: 'Invoiced',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.appointment_status || '-',
    // },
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
        preDisabled={['Date', 'Patient Name', 'Doctor', 'Speciality', 'Date', 'Status']}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default AllAppointmenReportTable;
