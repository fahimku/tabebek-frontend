import { Box, IconButton } from '@mui/material';
import React, { useState } from 'react';
import DataTable from 'react-data-table-component';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';

import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import moment from 'moment';
import SettingsIcon from '@mui/icons-material/Settings';
import { t } from 'i18next';

const PatientClinicNoteReportTable = ({ tableData, loading, totalRows, handlePerRowsChange, handlePageChange }) => {
  const [open, setOpen] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState(['Diagonosis', 'Chief Complaints']);
  // console.log(tableData);

  const tableColums = [
    {
      name: t('visit_date'),
      sortable: false,
      minWidth: '9rem',
      omit: false,
      cell: (row) => (
        <CustomTableCell value={row?.appointment_date ? moment(row?.appointment_date).format('DD-MM-YYYY') : '-'} />
      ),
    },
    {
      name: t('patient_mrn'),
      sortable: false,
      minWidth: '9rem',
      omit: false,
      selector: (row) => row?.patient_mrn || '-',
    },
    {
      name: t('patient_name'),
      sortable: false,
      minWidth: '9rem',
      omit: false,
      minWidth: '8rem',
      cell: (row) => {
        const iValue = <Box>{`${row?.first_name || ''} ${row?.middle_name || ''} ${row?.family_name || ''} `}</Box>;
        return <CustomTableCell value={iValue || '-'} />;
      },
    },
    {
      name: t('gender'),
      sortable: false,
      minWidth: '9rem',
      omit: false,
      selector: (row) => row?.gender || '-',
    },
    {
      name: t('patient_id'),
      sortable: false,
      minWidth: '9rem',
      omit: false,
      selector: (row) => row?.iqama_id_no || '-',
    },
    {
      name: t('practitioner_name'),
      sortable: false,
      minWidth: '5rem',
      omit: false,
      cell: (row) => <CustomTableCell value={row?.doctor_name || '-'} />,
      selector: (row) => row?.doctor_name || '',
    },
    {
      name: t('speciality'),
      sortable: false,
      minWidth: '9rem',
      omit: false,
      selector: (row) => row?.speciality || '-',
    },
    {
      name: t('appt_no'),
      sortable: true,
      minWidth: '9rem',
      omit: false,
      selector: (row) => row?.appointment_id || '-',
    },
    // {
    //   name: 'Claim ID',
    //   sortable: false,
    //   minWidth: '9rem',
    //   omit: false,
    //   cell: (row) => <CustomTableCell value={row?.iqama_id_no || '-'} />,
    // },
    {
      name: t('diagonosis'),
      sortable: false,
      minWidth: '9rem',
      omit: false,
      cell: (row) => row?.diagnosis || '-',
    },
    {
      name: t('chief_complaints'),
      sortable: false,
      minWidth: '9rem',
      omit: false,
      cell: (row) => <CustomTableCell value={row?.chiefcomplaint || '-'} />,
    },
    {
      name: t('clinic_notes'),
      sortable: false,
      minWidth: '9rem',
      omit: false,
      cell: (row) => (row?.template_note?.length !== 0 ? 'Yes' : 'No'),
    },
    {
      name: t('created_by'),
      sortable: false,
      minWidth: '9rem',
      omit: false,
      cell: (row) => row?.created_by || '-',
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
            paginationComponent={DataTablePagination}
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
        preDisabled={[
          'Visit Date',
          'Practitioner Name',
          'Speciality',
          'Appointment No.',
          'Patient MRN',
          'Patient Name',
        ]}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default PatientClinicNoteReportTable;
