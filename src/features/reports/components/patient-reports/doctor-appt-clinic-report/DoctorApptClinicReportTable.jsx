import React, { useState } from 'react';
import DataTable from 'react-data-table-component';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
// import ClinicNoteApptSideModal from './clinic-note-appt-side-modal/ClinicNoteApptSideModal';
import { Box, Button, Tooltip } from '@mui/material';
import DocApptClinicReportTableAccordion from './DocApptClinicReportTableAccordion';

const DoctorApptClinicReportTable = ({ tableData, filters, loading, buId, subSpId, defaultStart, defaultEnd }) => {
  const [open, setOpen] = useState(false);
  const [selectType, setSelectType] = useState('');
  const [selectStaffId, setSelectStaffId] = useState('');

  console.log(tableData,"tableData");
  

  const AddedNoteComp = ({ row }) => {
    return (
      <>
        <Tooltip placement="left" title={row?.added_note > 0 ? 'View Appointments' : 'No Appointments'}>
          <Button
            variant="text"
            onClick={() => {
              if (row?.added_note > 0) {
                setSelectType('added_note');
                setSelectStaffId(row?.doctor_id);
                setOpen(true);
              }
            }}
          >
            {row?.added_note}
          </Button>
        </Tooltip>
      </>
    );
  };

  const MissingNoteComp = ({ row }) => {
    var missingNotes = parseFloat(row?.total_appointments || 0) - parseFloat(row?.added_note || 0);
    return (
      <>
        <Tooltip placement="left" title={missingNotes > 0 ? 'View Appointments' : 'No Appointments'}>
          <Button
            variant="text"
            onClick={() => {
              if (missingNotes > 0) {
                setSelectType('missing_note');
                setSelectStaffId(row?.doctor_id);
                setOpen(true);
              }
            }}
          >
            {missingNotes}
          </Button>
        </Tooltip>
      </>
    );
  };

  // const tableColums = [
  //   {
  //     name: 'Practitioner',
  //     sortable: false,
  //     omit: false,
  //     cell: (row) => <CustomTableCell value={row?.doctor_name} />,
  //     selector: (row) => row?.doctor_name || '-',
  //   },
  //   {
  //     name: '# of patients',
  //     sortable: false,
  //     omit: false,
  //     selector: (row) => row?.patient_info?.length || 0,
  //   },
  //   {
  //     name: 'Scheduled',
  //     sortable: false,
  //     omit: false,
  //     selector: (row) => row?.Scheduled || 0,
  //   },
  //   {
  //     name: 'Confirmed',
  //     sortable: false,
  //     omit: false,
  //     selector: (row) => row?.Confirmed || 0,
  //   },
  //   {
  //     name: 'Arrived',
  //     sortable: false,
  //     omit: false,
  //     selector: (row) => row?.Arrived || 0,
  //   },
  //   {
  //     name: 'Visited',
  //     sortable: false,
  //     omit: false,
  //     selector: (row) => row?.visited_count || 0,
  //   },
  //   {
  //     name: 'Attended',
  //     sortable: false,
  //     omit: false,
  //     selector: (row) => row?.attendance_count || 0,
  //   },
  //   {
  //     name: 'Signatured',
  //     sortable: false,
  //     omit: false,
  //     selector: (row) => row?.signature_count || 0,
  //   },
  //   {
  //     name: 'Reschedule Count',
  //     sortable: false,
  //     omit: false,
  //     selector: (row) => row?.reschedule_count || 0,
  //   },
  //   {
  //     name: 'Absent Count',
  //     sortable: false,
  //     omit: false,
  //     selector: (row) => row?.absent_count || 0,
  //   },
  //   {
  //     name: 'Walk in',
  //     sortable: false,
  //     omit: false,
  //     selector: (row) => row?.walk_in_count || 0,
  //   },
  //   {
  //     name: 'No Show',
  //     sortable: false,
  //     omit: false,
  //     selector: (row) => row?.no_show_count || 0,
  //   },
  //   {
  //     name: 'Cancelled',
  //     sortable: false,
  //     omit: false,
  //     selector: (row) => row?.Cancelled || 0,
  //   },
  //   {
  //     name: 'Total',
  //     sortable: false,
  //     omit: false,
  //     selector: (row) => row?.total_appointments || 0,
  //   },
  //   {
  //     name: 'Added Note',
  //     sortable: false,
  //     omit: false,
  //     cell: (row) => <AddedNoteComp row={row} />,
  //     selector: (row) => row?.added_note || 0,
  //   },
  //   {
  //     name: 'Missing Note',
  //     sortable: false,
  //     omit: false,
  //     cell: (row) => <MissingNoteComp row={row} />,
  //     selector: (row) => parseFloat(row?.total_count || 0) - parseFloat(row?.added_note || 0) || 0,
  //   },
  //   {
  //     name: 'Notes Performance(%)',
  //     sortable: false,
  //     omit: false,
  //     selector: (row) => {
  //       const added_performance = (parseFloat(row?.added_note) / (row?.patient_info?.length * 2)) * 100;
  //       return (
  //         <Box
  //           sx={{
  //             color: added_performance < 50 ? 'red' : '',
  //           }}
  //         >{`${added_performance ? Math.round(added_performance) : 0} %`}</Box>
  //       );
  //     },
  //   },
  //   {
  //     name: 'Attended Performance(%)',
  //     sortable: false,
  //     omit: false,
  //     selector: (row) => {
  //       const added_performance = (parseFloat(row?.attendance_count) / parseFloat(row?.total_count)) * 100;
  //       return (
  //         <Box
  //           sx={{
  //             color: added_performance < 70 ? 'red' : '',
  //           }}
  //         >{`${added_performance ? Math.round(added_performance) : 0} %`}</Box>
  //       );
  //     },
  //   },
  // ];

  const staticColumns = [
    {
      name: 'Practitioner',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.doctor_name} />,
      selector: (row) => row?.doctor_name || '-',
    },
    {
      name: '# of patients',
      sortable: false,
      omit: false,
      selector: (row) => row?.patient_info?.length || 0,
    },
  ];
  
  // Dynamically create columns based on appointment status
  const statusColumns = (tableData?.appointment_satus || []).map((status) => ({
    name: status.name,
    sortable: false,
    omit: false,
    selector: (row) => row?.[status.name] || 0,
  }));
  
  const finalStaticColumns = [
    {
      name: 'Total',
      sortable: false,
      omit: false,
      selector: (row) => row?.total_appointments || 0,
    },
    {
      name: 'Added Note',
      sortable: false,
      omit: false,
      cell: (row) => <AddedNoteComp row={row} />,
      selector: (row) => row?.added_note || 0,
    },
    {
      name: 'Missing Note',
      sortable: false,
      omit: false,
      cell: (row) => <MissingNoteComp row={row} />,
      selector: (row) => parseFloat(row?.total_appointments || 0) - parseFloat(row?.added_note || 0) || 0,
    },
    {
      name: 'Notes Performance(%)',
      sortable: false,
      omit: false,
      selector: (row) => {
        const added_performance = (parseFloat(row?.added_note) / (row?.patient_info?.length * 2)) * 100;
        return (
          <Box sx={{ color: added_performance < 50 ? 'red' : '' }}>
            {`${added_performance ? Math.round(added_performance) : 0} %`}
          </Box>
        );
      },
    },
    {
      name: 'Attended Performance(%)',
      sortable: false,
      omit: false,
      selector: (row) => {
        const added_performance = (parseFloat(row?.signature_count) / parseFloat(row?.total_appointments)) * 100;
        return (
          <Box sx={{ color: added_performance < 70 ? 'red' : '' }}>
            {`${added_performance ? Math.round(added_performance) : 0} %`}
          </Box>
        );
      },
    },
  ];
  
  const tableColums = [...staticColumns, ...statusColumns, ...finalStaticColumns];
  
  const ExpandedComponent = ({ data }) => <DocApptClinicReportTableAccordion selectedItem={data} />;

  return (
    <>
      <DataTable
        title={filters}
        columns={tableColums}
        data={tableData?.data || []}
        pagination
        paginationComponent={CustomTablePagination}
        progressPending={loading}
        progressComponent={<LinearIndeterminate />}
        direction="auto"
        fixedHeaderScrollHeight="600px"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        pointerOnHover
        expandableRows
        expandableRowsComponent={ExpandedComponent}
        customStyles={customStyles}
      />
      <Box
        sx={{
          width: '100%',
          color: 'green !important',
          fontSize: '1.5rem',
          margin: '1rem 0',
          textAlign: 'center',
        }}
      >
        {loading ? 'الرجاء الانتظار بضع ثواني لحين اكتمال المعالجه' : ''}
      </Box>
      {open && (
        ""
        // <ClinicNoteApptSideModal
        //   open={open}
        //   close={() => setOpen(false)}
        //   selectType={selectType}
        //   buId={buId}
        //   subSpId={subSpId}
        //   defaultStart={defaultStart}
        //   defaultEnd={defaultEnd}
        //   selectStaffId={selectStaffId}
        // />
      )}
    </>
  );
};

export default DoctorApptClinicReportTable;
