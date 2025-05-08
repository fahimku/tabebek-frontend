import moment from 'moment';
import React, { useState } from 'react';
import DataTable from 'react-data-table-component';
import { useDispatch } from 'react-redux';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { InvoiceToolbar } from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print';
// import { ClinicNoteApptPrint } from 'src/features/reports/config/ReportsApi';
import ClinicalNoteApptPrint from './ClinicalNoteApptPrint';

const CNNoteTableAction = ({ row }) => {
  const dispatch = useDispatch();

  const [singleNote, setSingleNote] = useState(null);

  console.log({ row });

  const handleOpen = () => {
    if (row?.id) {
      // dispatch(ClinicNoteApptPrint(row?.id))
      //   .unwrap()
      //   .then(({ data }) => {
      //     if (data?.success) {
      //       setSingleNote(data?.data);
      //     }
      //   });
    }
  };
  return (
    <InvoiceToolbar handleOpen={handleOpen}>
      <ClinicalNoteApptPrint invoice={singleNote} />
    </InvoiceToolbar>
  );
};

const ClinicNoteApptSideModalTable = ({
  tableData,
  filters,
  loading,
  selectType,
  totalRows,
  handlePerRowsChange,
  handlePageChange,
}) => {
  const tableColums = [
    {
      name: 'Date',
      sortable: false,
      omit: false,
      selector: (row) => (row?.appointment_date ? moment(row?.appointment_date).format('DD-MM-YYYY') : '-'),
    },
    {
      name: 'Appt. ID',
      sortable: false,
      omit: false,
      selector: (row) => row?.appointment_id || '-',
    },
    {
      name: 'Practitioner',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.doctor_name} />,
      selector: (row) => row?.doctor_name || '-',
    },
    {
      name: 'Appt. Status',
      sortable: false,
      omit: false,
      selector: (row) => row?.appointment_status || 0,
    },
    {
      name: 'Patient',
      sortable: false,
      omit: false,
      cell: (row) => (
        <CustomTableCell
          value={`${row?.patient_information?.patient_mrn || ''} - ${row?.patient_information?.first_name || ''} ${
            row?.patient_information?.family_name || ''
          }`}
        />
      ),
      selector: (row) =>
        `${row?.patient_information?.patient_mrn || ''} - ${row?.patient_information?.first_name || ''} ${
          row?.patient_information?.family_name || ''
        }` || 0,
    },
    {
      name: 'Speciality',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.speciality_information?.speciality} />,
      selector: (row) => row?.speciality_information?.speciality || 0,
    },
    {
      name: 'Time',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={`${row?.start_time || '-'} - ${row?.end_time || '-'}`} />,
      selector: (row) => `${row?.start_time || '-'} - ${row?.end_time || '-'}` || 0,
    },
    {
      name: 'Action',
      sortable: false,
      omit: selectType === 'missing_note',
      cell: (row) => <CNNoteTableAction row={row} />,
    },
  ];

  return (
    <>
      <DataTable
        title={filters}
        columns={tableColums}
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
        fixedHeaderScrollHeight="600px"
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

export default ClinicNoteApptSideModalTable;
