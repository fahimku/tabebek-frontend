import React from 'react';
import DataTable from 'react-data-table-component';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import { useMemo } from 'react';
import UpdateBulkApptModal from './components/OldUpdateBulkApptModal';
import AddUpdateBulkAppointmentModal from '../components/AddUpdateBulkAppointmentModal';
import { getDateFormate } from 'src/constants/helper';
import { IconButton } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const CompletedBulkTable = ({ tableData, filters, loading, totalRows, handlePerRowsChange, handlePageChange }) => {
  const navigate = useNavigate();

  const tableColums = useMemo(
    () => [
      {
        name: 'Invoice No.',
        sortable: true,
        omit: false,
        selector: (row) => row?.invoice_number || '-',
      },
      {
        name: 'Approval No.',
        sortable: true,
        omit: false,
        selector: (row) => row?.approval_information?.approval_number || '-',
      },
      {
        name: 'Date',
        sortable: true,
        omit: false,
        selector: (row) => (row?.bulk_created_date ? getDateFormate(new Date(row?.bulk_created_date)) : '-'),
      },
      {
        name: 'Patient',
        sortable: true,
        omit: false,
        selector: (row) =>
          `${row?.patient_information?.patient_mrn || ''} - ${row?.patient_information?.first_name || ''} ${
            row?.patient_information?.family_name || ''
          } `,
        fixed: true,
      },
      {
        name: 'Code',
        sortable: true,
        omit: false,
        selector: (row) => row?.service_code || '-',
        fixed: true,
      },
      {
        name: 'Description',
        sortable: true,
        omit: false,
        selector: (row) => row?.service_description_english || '-',
        fixed: true,
      },
      {
        name: 'No. Of Sessions',
        sortable: true,
        omit: false,
        selector: (row) => row?.no_of_session || '-',
      },
      {
        name: 'qty.',
        sortable: true,
        omit: false,
        selector: (row) => row?.quantity || 0,
      },
      {
        name: 'Credit note qty.',
        sortable: true,
        omit: false,
        selector: (row) => row?.credit_note_qty || 0,
      },
      {
        name: 'total count',
        sortable: true,
        omit: false,
        selector: (row) => row?.bulkCount?.total_count || 0,
      },
      {
        name: 'consumed count',
        sortable: true,
        omit: false,
        selector: (row) => row?.bulkCount?.consumed_count || 0,
      },
      {
        name: 'remaining qty',
        sortable: true,
        omit: false,
        selector: (row) => row?.bulkCount?.remaining_qty || 0,
      },
      {
        name: 'Action',
        cell: (row) => (
          <>
            {/* <AddUpdateBulkAppointmentModal selectedItem={row} value={1} /> */}

            <IconButton
              onClick={() => {
                const state = { updateSelectedItem: row };
                navigate('/bulk-appointment-update', { state });
              }}
            >
              <AddBoxIcon />
            </IconButton>

            {/* <UpdateBulkApptModal selectedItem={row} />, */}
          </>
        ),
      },
    ],
    []
  );

  return (
    <>
      {filters}
      <DataTable
        title={''}
        columns={tableColums}
        data={tableData}
        pagination
        paginationServer
        paginationTotalRows={totalRows}
        paginationComponent={CustomTablePagination}
        progressPending={loading}
        progressComponent={<LinearIndeterminate />}
        onChangeRowsPerPage={handlePerRowsChange}
        onChangePage={handlePageChange}
        defaultSortFieldId={1}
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

export default CompletedBulkTable;
