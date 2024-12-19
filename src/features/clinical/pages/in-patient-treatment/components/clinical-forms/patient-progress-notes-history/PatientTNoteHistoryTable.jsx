import React from 'react';
import DataTable from 'react-data-table-component';
import { getDateFormate } from 'src/constants/helper';

import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import PatientTNoteHistoryAction from './PatientTNoteHistoryAction';
import { Chip, Stack, Tooltip } from '@mui/material';
import DataTablePagination from 'src/components/ui/DataTablePagination';

const PatientTNoteHistoryTable = ({
  tableData,
  filters,
  loading,
  totalRows,
  handlePageChange,
  handlePerRowsChange,
  setOpen,
  disabledStatus,
}) => {
  const tableColums = [
    {
      name: 'Form Name',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={row?.template_informaion?.name}>
          <span>{row?.template_informaion?.name || '-'}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Appt. No.',
      sortable: false,
      omit: false,
      selector: (row) => `${row?.appointment_number}`,
    },
    {
      name: 'Appt. Date',
      sortable: false,
      omit: false,
      selector: (row) => getDateFormate(new Date(row?.appointment_date)),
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
      name: 'Status',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Stack
          direction="row"
          spacing={1}
          sx={{
            '.MuiChip-root': {
              color: (t) => (row?.clinic_note_status === 'Finalize' ? t.palette.primary.main : '#000'),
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
          <Chip label={row?.clinic_note_status === 'Finalize' ? 'Finalized' : 'Draft'} />
        </Stack>
      ),
    },
    {
      name: 'Action',
      cell: (row) => (
        <PatientTNoteHistoryAction size="small" singleNote={row} setOpen={setOpen} disabledStatus={disabledStatus} />
      ),
      allowOverflow: true,
    },
  ];
  console.log('tableData->', tableData);
  return (
    <>
      <DataTable
        title={filters}
        columns={tableColums}
        data={tableData}
        pagination
        progressPending={loading}
        paginationComponent={DataTablePagination}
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
    </>
  );
};

export default PatientTNoteHistoryTable;
// (
//   <Stack
//     direction="row"
//     spacing={1}
//     sx={{
//       '.MuiChip-root': {
//         color: (t) => (row?.clinic_note_status === 'Finalize' ? '#000' : t.palette.primary.main),
//         backgroundColor: (t) => (row?.clinic_note_status === 'Finalize' ? '#d3d3d347' : '#c8f6ff57'),
//         fontWeight: 600,
//         borderRadius: '5px',
//         height: '25px',
//         '.MuiChip-label': {
//           paddingLeft: '7px',
//           paddingRight: '7px',
//         },
//       },
//     }}
//   >
//     <Chip label={row?.clinic_note_status === 'Finalize' ? 'Finalized' : 'Draft'} />
//   </Stack>
// ),
