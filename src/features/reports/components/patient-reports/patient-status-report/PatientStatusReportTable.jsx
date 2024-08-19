import { Box, IconButton, Tooltip } from '@mui/material';
import React, { useState } from 'react';
import DataTable from 'react-data-table-component';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';

import SettingsIcon from '@mui/icons-material/Settings';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { useNavigate } from 'react-router-dom';
import moment from 'moment';
import i18n from 'src/i18n/i18n';

const PatientStatusReportTable = ({
  tableData,
  filters,
  loading,
  totalRows,
  handlePerRowsChange,
  handlePageChange,
}) => {
  const [open, setOpen] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);

  const tableColums = [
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
      name: 'National ID',
      sortable: false,
      minWidth: '9rem',
      omit: false,

      cell: (row) => <CustomTableCell value={row?.iqama_id_no || '-'} />,
      selector: (row) => (
        <Tooltip placement="left" title={row?.iqama_id_no}>
          <span>{row?.iqama_id_no}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Phone',
      sortable: false,
      minWidth: '9rem',
      omit: false,
      selector: (row) => row?.phone || '-',
    },
    {
      name: 'Email',
      sortable: false,
      minWidth: '9rem',
      omit: false,

      cell: (row) => <CustomTableCell value={row?.email || '-'} />,
      selector: (row) => row?.email || '-',
    },

    {
      name: 'Registration Date',
      sortable: false,
      minWidth: '9rem',
      omit: false,
      selector: (row) => (row?.registration_date ? moment(row?.registration_date).format('DD-MM-YYYY') : '-'),
    },
    {
      name: 'Country',
      sortable: false,
      minWidth: '9rem',
      omit: false,
      selector: (row) => row?.country_information?.name || '-',
    },

    {
      name: 'Last Appt date',
      sortable: false,
      minWidth: '9rem',
      omit: false,
      selector: (row) => row?.last_appt?.appointment_date || '-',
      cell: (row) => <CustomTableCell value={row?.last_appt?.appointment_date || '-'} />,
    },

    {
      name: 'Appt ID',
      sortable: false,
      minWidth: '9rem',
      omit: false,
      selector: (row) => row?.last_appt?.appointment_id || '-',
      cell: (row) => <CustomTableCell value={row?.last_appt?.appointment_id || '-'} />,
    },
    {
      name: 'Doctor',
      sortable: false,
      minWidth: '9rem',
      omit: false,
      selector: (row) => row?.last_appt?.doctor_name || '-',
      cell: (row) => <CustomTableCell value={row?.last_appt?.doctor_name || '-'} />,
    },

    {
      name: 'Speclaity',
      sortable: false,
      minWidth: '9rem',
      omit: false,
      selector: (row) => row?.last_appt?.speciality || '-',
      cell: (row) => <CustomTableCell value={row?.last_appt?.speciality || '-'} />,
    },

    {
      name: 'Service',
      sortable: false,
      minWidth: '9rem',
      omit: false,
      selector: (row) =>
        (row?.last_appt?.services &&
          row?.last_appt?.services.length > 0 &&
          row?.last_appt?.services
            .map((val) => val[i18n.dir() === 'ltr' ? 'english_description' : 'arabic_description'])
            .toString()) ||
        '-',
      cell: (row) => (
        <CustomTableCell
          value={
            (row?.last_appt?.services &&
              row?.last_appt?.services.length > 0 &&
              row?.last_appt?.services
                .map((val) => val[i18n.dir() === 'ltr' ? 'english_description' : 'arabic_description'])
                .toString()) ||
            '-'
          }
        />
      ),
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
      cell: () => <></>,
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
        {filters}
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
        preDisabled={['Patient MRN', 'Patient Name']}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default PatientStatusReportTable;
