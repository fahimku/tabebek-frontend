import React from 'react';
import DataTable from 'react-data-table-component';
import { getDateFormate } from 'src/constants/helper';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import PatientTreatmentNoteAction from './PatientTreatmentNoteAction';
import { Chip, Stack, Tooltip } from '@mui/material';

const PatientTreatmentNoteTable = ({
  tableData,
  filters,
  loading,
  totalRows,
  setIsCreate,
  handlePageChange,
  handlePerRowsChange,
}) => {
  const tableColums = [
    {
      name: 'Form Name',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={row?.template_informaion?.name || ''}>
          <span>{row?.template_informaion?.name || ''}</span>
        </Tooltip>
      ),
    },
    // {
    //   name: 'Document code',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.template_informaion?.template_code || '-',
    // },
    // {
    //   name: 'Document Version',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.version_code || '-',
    // },
    // {
    //   name: 'Document Date',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => getDateFormate(new Date(row?.version_date)) || '-',
    // },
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
    // {
    //   name: 'Branch',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => (
    //     <Tooltip placement="left" title={row?.business_unit_information?.name || ''}>
    //       <span>{row?.business_unit_information?.name || ''}</span>
    //     </Tooltip>
    //   ),
    // },
    // {
    //   name: 'Speciality',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.speciality_information?.speciality_name,
    // },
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
    // {
    //   name: 'Start Time',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.start_time,
    // },
    // {
    //   name: 'End Time',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.end_time,
    // },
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
      cell: (row) => <PatientTreatmentNoteAction size="small" singleNote={row} setIsCreate={setIsCreate} />,
      allowOverflow: true,
    },
  ];

  //   const ExpandedComponent = ({ data }) => <ViewUserInfo selectedItem={data} />;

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
        // expandableRows
        // expandableRowsComponent={ExpandedComponent}
        pointerOnHover
        customStyles={customStyles}
      />
    </>
  );
};

export default PatientTreatmentNoteTable;
