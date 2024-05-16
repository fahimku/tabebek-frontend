import { Box, IconButton, Tooltip } from '@mui/material';
import React, { useState } from 'react';
import DataTable from 'react-data-table-component';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import moment from 'moment';
import SettingsIcon from '@mui/icons-material/Settings';

const PatientClinicNoteReportTable = ({ tableData, loading, totalRows, handlePerRowsChange, handlePageChange }) => {
  const [open, setOpen] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([
    'Practitioner Name',
    'Speciality',
    'Appointment No.',
    'Patient MRN',
    'Patient Name',
    'Visit Date',
    'Claim ID',
    'Diagonosis',
    'Chief Complaints',
    'Clinic Notes',
  ]);

  const tableColums = [
    {
      name: 'Practitioner Name',
      sortable: false,
      minWidth: '5rem',
      omit: false,
      selector: (row, i) => i + 1,
    },
    {
      name: 'Speciality',
      sortable: false,
      minWidth: '9rem',
      omit: false,
      selector: (row) => (row?.registration_date ? moment(row?.registration_date).format('DD-MM-YYYY') : '-'),
    },
    {
      name: 'Appointment No.',
      sortable: true,
      minWidth: '9rem',
      omit: false,
      selector: (row) => row?.salutation || '-',
    },
    {
      name: 'Patient MRN',
      sortable: false,
      minWidth: '9rem',
      omit: false,
      selector: (row) => row?.patient_mrn || '-',
    },
    {
      name: 'Patient Name',
      sortable: false,
      minWidth: '9rem',
      omit: false,
      minWidth: '8rem',
      cell: (row) => {
        const iValue = <Box>{` ${row?.first_name || ''} ${row?.middle_name || ''} ${row?.family_name || ''} `}</Box>;
        return <CustomTableCell value={iValue || '-'} />;
      },
      selector: (row) => (
        <Tooltip placement="left" title={` ${row?.first_name || ''} ${row?.family_name || ''}`}>
          <span>{` ${row?.first_name || ''} ${row?.family_name || ''}`}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Visit Date',
      sortable: false,
      minWidth: '9rem',
      omit: false,
      cell: (row) => <CustomTableCell value={row?.iqama_id_no || '-'} />,
    },
    {
      name: 'Claim ID',
      sortable: false,
      minWidth: '9rem',
      omit: false,
      cell: (row) => <CustomTableCell value={row?.iqama_id_no || '-'} />,
    },
    {
      name: 'Diagonosis',
      sortable: false,
      minWidth: '9rem',
      omit: false,
      cell: (row) => <CustomTableCell value={row?.iqama_id_no || '-'} />,
    },
    {
      name: 'Chief Complaints',
      sortable: false,
      minWidth: '9rem',
      omit: false,
      cell: (row) => <CustomTableCell value={row?.iqama_id_no || '-'} />,
    },
    {
      name: 'Clinic Notes',
      sortable: false,
      minWidth: '9rem',
      omit: false,
      cell: (row) => <CustomTableCell value={row?.iqama_id_no || '-'} />,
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

  const visibleColumns = tableColums.filter((column) => {
    return !omittedColumns?.includes(column?.name);
  });
  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

  return (
    <>
      <Box>
        <Box sx={{ pt: 4 }}>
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
        </Box>
      </Box>
      <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColums}
        omittedColumns={omittedColumns}
        preDisabled={['Practitioner Name', 'Speciality', 'Appointment No.', 'Patient MRN', 'Patient Name']}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default PatientClinicNoteReportTable;
