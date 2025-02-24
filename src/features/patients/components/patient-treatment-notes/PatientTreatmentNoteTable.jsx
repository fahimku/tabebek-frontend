import React from 'react';
import DataTable from 'react-data-table-component';
import { getDateFormate } from 'src/constants/helper';

import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import PatientTreatmentNoteAction from './PatientTreatmentNoteAction';
import { Chip, Stack, Tooltip } from '@mui/material';
import DataTablePagination from 'src/components/ui/DataTablePagination';
import { t } from 'i18next';
import moment from 'moment';

const PatientTreatmentNoteTable = ({
  tableData,
  filters,
  loading,
  totalRows,
  setIsCreate,
  handlePageChange,
  handlePerRowsChange,
  handleRefresh
}) => {
  const tableColums = [
    {
      name: 'Form Name',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={row?.template_information?.name || ''}>
          <span>{row?.template_information?.name || ''}</span>
        </Tooltip>
      ),
      width: "12rem",
    },
    {
      name: t('Template Type'),
      sortable: false,
      selector: (row) => (
        <Tooltip placement="left" title={row?.template_type || row?.template_information?.template_type || ''}>
          <span>{row?.template_type || row?.template_information?.template_type || ''}</span>
        </Tooltip>
      ),
      width: "11rem",
    },
    {
      name: 'Create Date',
      sortable: false,
      omit: false,
      selector: (row) => moment(row?.create_date).format("DD-MM-YYYY") || "-",
      width: "9rem"
    },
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
      name: 'Appt. ID',
      sortable: false,
      omit: false,
      selector: (row) => `${row?.appointment_information?.id || "-"}`,
      width: "9rem"
    },
    {
      name: 'Appt. Date',
      sortable: false,
      omit: false,
      selector: (row) => row?.appointment_information?.appointment_date ? getDateFormate(new Date(row?.appointment_information?.appointment_date)) : "-",
      width: "10rem"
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
        <Tooltip placement="left" title={row?.practitioner_information?.name || ''}>
          <span>{row?.practitioner_information?.name || ''}</span>
        </Tooltip>
      ),
      width: "11rem"
    },
    {
      name: "Created By",
      sortable: false,
      omit: false,
      selector: row => row?.created_by_information?.name || "",
      width: "10rem"
    },
    {
      name: t('Practitioner Status'),
      sortable: false,
      omit: false,
      selector: (row) => (
        <Stack
          direction="row"
          spacing={1}
          sx={{
            '.MuiChip-root': {
              color: (t) => (row?.practitioner_status === 'Approved' ? t.palette.primary.main : '#000'),
              backgroundColor: (t) => (row?.practitioner_status === 'Approved' ? '#c8f6ff57' : '#d3d3d347'),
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
          {/* <Chip label={row?.clinic_note_status === 'Finalize' ? 'Finalized' : 'Draft'} /> */}
          <Chip label={row?.practitioner_status} />
        </Stack>
      ),
      width: "16rem"
    },

    // {
    //   name: t('Share Status'),
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => (
    //     <Stack
    //       direction="row"
    //       spacing={1}
    //       sx={{
    //         '.MuiChip-root': {
    //           color: (t) => (row?.share_status === 'Approved' ? t.palette.primary.main : '#000'),
    //           backgroundColor: (t) => (row?.share_status === 'Approved' ? '#c8f6ff57' : '#d3d3d347'),
    //           fontWeight: 600,
    //           borderRadius: '5px',
    //           height: '25px',
    //           '.MuiChip-label': {
    //             paddingLeft: '7px',
    //             paddingRight: '7px',
    //           },
    //         },
    //       }}
    //     >
    //       {/* <Chip label={row?.clinic_note_status === 'Finalize' ? 'Finalized' : 'Draft'} /> */}
    //       <Chip label={row?.share_status} />
    //     </Stack>
    //   ),
    //   width: "11rem"
    // },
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
    // {
    //   name: 'Status',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => (
    //     <Stack
    //       direction="row"
    //       spacing={1}
    //       sx={{
    //         '.MuiChip-root': {
    //           color: (t) => (row?.practitioner_status === 'Approved' ? t.palette.primary.main : '#000'),
    //           backgroundColor: (t) => (row?.practitioner_status === 'Approved' ? '#c8f6ff57' : '#d3d3d347'),
    //           fontWeight: 600,
    //           borderRadius: '5px',
    //           height: '25px',
    //           '.MuiChip-label': {
    //             paddingLeft: '7px',
    //             paddingRight: '7px',
    //           },
    //         },
    //       }}
    //     >
    //       {/* <Chip label={row?.clinic_note_status === 'Finalize' ? 'Finalized' : 'Draft'} /> */}
    //       <Chip label={row?.share_status === 'Draft' ? 'Draft' : 'Approved'} />
    //     </Stack>
    //   ),
    // },
    {
      name: 'Action',
      cell: (row) => <PatientTreatmentNoteAction size="small" singleNote={row} setIsCreate={setIsCreate} handleRefresh={handleRefresh} />,
      allowOverflow: true,
      button: true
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
        paginationComponent={DataTablePagination}
        progressComponent={<LinearIndeterminate />}
        paginationServer
        paginationTotalRows={totalRows}
        onChangeRowsPerPage={handlePerRowsChange}
        onChangePage={handlePageChange}
        //  defaultSortFieldId={1}
        direction="auto"
        fixedHeaderScrollHeight="75vh"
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
