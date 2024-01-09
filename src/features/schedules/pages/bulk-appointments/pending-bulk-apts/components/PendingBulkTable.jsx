import React from 'react';
import DataTable from 'react-data-table-component';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import { useMemo } from 'react';
import MuiIcon from 'src/components/ui/MuiIcon';
import AddBoxIcon from '@mui/icons-material/AddBox';
import CreateBulkApptModal from './CreateBulkApptModal';
import { getDateFormate } from 'src/constants/helper';
import { Tooltip } from '@mui/material';
import i18next from 'i18next';

const disableIcon = (
  <MuiIcon
    statusImage={
      <AddBoxIcon
        sx={{
          fill: (t) => `${t.palette.gray.light} !important`,
        }}
      />
    }
  />
);

const PendingBulkTable = ({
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
        selector: (row) =>
          row?.invoice_information
            ? row?.invoice_information?.invoice_number
              ? `INV-${row?.invoice_information?.invoice_number}`
              : `PR-${row?.invoice_information?.performa_number}`
            : '-',
      },
      {
        name: 'Service Order No.',
        sortable: false,
        omit: false,
        selector: (row) =>
          row?.service_order_information
            ? row?.service_order_information?.order_number
              ? `SER-${row?.service_order_information?.order_number}`
              : `SER-${row?.service_order_information?.draft_number}`
            : '-',
      },
      {
        name: 'Date',
        sortable: false,
        omit: false,
        selector: (row) => (row?.bulk_date ? getDateFormate(new Date(row?.bulk_date)) : '-'),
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
        fixed: true,
      },
      {
        name: 'Code',
        sortable: false,
        omit: false,
        selector: (row) => row?.service_information?.code || '-',
        fixed: true,
      },
      {
        name: 'Description',
        sortable: false,
        omit: false,
        selector: (row) =>
          row?.service_information[i18next.dir() === 'ltr' ? 'english_description' : 'arabic_description'] || '-',
        fixed: true,
      },
      {
        name: 'No. Of Sessions',
        sortable: false,
        omit: false,
        selector: (row) => row?.service_information?.no_of_session || '-',
      },
      {
        name: 'qty.',
        sortable: false,
        omit: false,
        selector: (row) => row?.service_information?.quantity || 0,
      },
      {
        name: 'Credit note qty.',
        sortable: false,
        omit: false,
        selector: (row) => row?.service_information?.credit_note_qty || 0,
      },
      {
        name: 'Action',
        cell: (row) =>
          Number(row?.service_information?.quantity || 0) - Number(row?.service_information?.credit_note_qty || 0) !==
          0 ? (
            <CreateBulkApptModal selectedItem={row} fetchList={fetchList} />
          ) : (
            disableIcon
          ),
        allowOverflow: true,
        button: true,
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

export default PendingBulkTable;
