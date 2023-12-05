import React, { useCallback, useState } from 'react';
import DataTable from 'react-data-table-component';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import { useMemo } from 'react';
import UpdateBulkApptModal from './UpdateBulkApptModal';
import ViewBulkCompletedModal from '../../components/ViewBulkCompletedModal';
import { ViewBulkAppointment } from '../../config/BulkAppointmentApi';
import { InvoiceToolbar } from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print';
import BulkPrint from '../../components/BulkPrint';
import { useDispatch } from 'react-redux';
import { getDateFormate } from 'src/constants/helper';
import { Tooltip } from '@mui/material';

const BulkPrintComp = ({ row }) => {
  const dispatch = useDispatch();
  const [printAbleBulk, setPrintAbleBulk] = useState({});
  const handleOpenPreview = useCallback((selectedId) => {
    dispatch(ViewBulkAppointment(selectedId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) setPrintAbleBulk(data?.data);
      });
  }, []);
  return (
    <InvoiceToolbar handleOpen={() => handleOpenPreview(row?.id)}>
      <BulkPrint bulkData={printAbleBulk} />
    </InvoiceToolbar>
  );
};

const CompletedBulkTable = ({
  tableData,
  filters,
  loading,
  totalRows,
  handlePerRowsChange,
  handlePageChange,
  fetchList,
}) => {
  const tableColums = useMemo(
    () => [
      {
        name: 'Invoice No.',
        sortable: false,
        omit: false,
        selector: (row) => (row?.invoice_number ? `INV ${row?.invoice_number}` : `PR ${row?.performa_number}` || '-'),
      },
      {
        name: 'Approval No.',
        sortable: false,
        omit: false,
        selector: (row) => row?.approval_information?.approval_no || '-',
      },
      {
        name: 'Date',
        sortable: false,
        omit: false,
        selector: (row) => (row?.bulk_created_date ? getDateFormate(new Date(row?.bulk_created_date)) : '-'),
      },
      {
        name: 'Patient',
        sortable: false,
        omit: false,
        selector: (row) => (
          <Tooltip
            placement="left"
            title={`${row?.patient_information?.patient_mrn || ''} - ${row?.patient_information?.first_name || ''} ${
              row?.patient_information?.family_name || ''
            } `}
          >
            <span>{`${row?.patient_information?.patient_mrn || ''} - ${row?.patient_information?.first_name || ''} ${
              row?.patient_information?.family_name || ''
            } `}</span>
          </Tooltip>
        ),
        // selector: (row) =>
        //   `${row?.patient_information?.patient_mrn || ''} - ${row?.patient_information?.first_name || ''} ${
        //     row?.patient_information?.family_name || ''
        //   } `,
        fixed: true,
      },
      {
        name: 'Code',
        sortable: false,
        omit: false,
        selector: (row) => row?.service_code || '-',
        fixed: true,
      },
      {
        name: 'Description',
        sortable: false,
        omit: false,
        selector: (row) => row?.service_description_english || '-',
        fixed: true,
      },
      {
        name: 'No. Of Sessions',
        sortable: false,
        omit: false,
        selector: (row) => row?.no_of_session || '-',
      },
      {
        name: 'qty.',
        sortable: false,
        omit: false,
        selector: (row) => row?.quantity || 0,
      },
      {
        name: 'Credit note qty.',
        sortable: false,
        omit: false,
        selector: (row) => row?.credit_note_qty || 0,
      },
      {
        name: 'total count',
        sortable: false,
        omit: false,
        selector: (row) => row?.bulkCount?.total_count || 0,
      },
      {
        name: 'consumed count',
        sortable: false,
        omit: false,
        selector: (row) => row?.bulkCount?.consumed_count || 0,
      },
      {
        name: 'remaining qty',
        sortable: false,
        omit: false,
        selector: (row) => row?.bulkCount?.remaining_qty || 0,
      },
      {
        name: 'Action',
        cell: (row) => (
          <>
            <ViewBulkCompletedModal selectedItem={row} />
            <UpdateBulkApptModal selectedItem={row} fetchList={fetchList} />
            <BulkPrintComp row={row} />
          </>
        ),
      },
    ],
    []
  );

  return (
    <>
      <DataTable
        title={filters}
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
        //  defaultSortFieldId={1}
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

export default CompletedBulkTable;
