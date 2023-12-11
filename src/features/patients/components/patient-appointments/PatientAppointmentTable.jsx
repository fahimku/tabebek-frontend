import React from 'react';
import DataTable from 'react-data-table-component';
import { getDateFormate } from 'src/constants/helper';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import PatientTreatmentNoteAction from './PatientAppointmentAction';
import { Chip, Stack, Tooltip } from '@mui/material';
import PatientApptInfo from './PatientApptInfo';

const PatientAppointmentTable = ({ tableData, filters, loading, totalRows, handlePageChange, handlePerRowsChange }) => {
  const tableColums = [
    {
      name: 'Date',
      sortable: false,
      omit: false,
      selector: (row) => (row?.appointment_date ? getDateFormate(new Date(row?.appointment_date)) : '-'),
    },
    {
      name: 'Appt. Id',
      sortable: false,
      omit: false,
      selector: (row) => row?.appointment_id,
    },
    {
      name: 'Practitioner',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={row?.staff_information?.name || ''}>
          <span>{row?.staff_information?.name || ''}</span>
        </Tooltip>
      ),
    },
    {
      name: 'speciality',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={row?.speciality_information?.name || ''}>
          <span>{row?.speciality_information?.name || ''}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Time',
      sortable: false,
      omit: false,
      selector: (row) => `${row?.start_time} - ${row?.end_time}`,
    },
    {
      name: 'Appt. Status',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Stack
          direction="row"
          spacing={1}
          sx={{
            '.MuiChip-root': {
              color: (t) => (row?.clinic_note_status === 'Scheduled' ? t.palette.primary.main : '#000'),
              backgroundColor: (t) => (row?.clinic_note_status === 'Finalize' ? '#c8f6ff57' : '#d3d3d347'),
              fontWeight: 600,
              borderRadius: '5px',
              height: '25px',
              '.MuiChip-label': {
                paddingLeft: '7px',
                paddingRight: '7px',
              },
            },
          }}
        >
          <Chip label={row?.appointment_status} />
        </Stack>
      ),
    },
    {
      name: 'Action',
      cell: (row) => <PatientTreatmentNoteAction size="small" row={row} />,
      allowOverflow: true,
    },
  ];

  const ExpandedComponent = ({ data }) => <PatientApptInfo selectedItem={data} />;

  return (
    <>
      <DataTable
        title={filters}
        columns={tableColums}
        data={tableData}
        pagination
        progressPending={loading}
        paginationComponent={CustomTablePagination}
        progressComponent={<LinearIndeterminate />}
        paginationServer
        paginationTotalRows={totalRows}
        onChangeRowsPerPage={handlePerRowsChange}
        onChangePage={handlePageChange}
        //  defaultSortFieldId={1}
        direction="auto"
        fixedHeaderScrollHeight="600px"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        expandableRows
        expandableRowsComponent={ExpandedComponent}
        pointerOnHover
        customStyles={customStyles}
      />
    </>
  );
};

export default PatientAppointmentTable;
