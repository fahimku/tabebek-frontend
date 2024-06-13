import React, { useState } from 'react';
import moment from 'moment';
import DataTable from 'react-data-table-component';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { fNumber } from 'src/utils/formatNumber';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { handleStatus } from 'src/features/billing-new/service-orders/service-order-table';

const PackageRefundReportTable = ({
  tableData,
  filters,
  loading,
  totalRows,
  handlePerRowsChange,
  handlePageChange,
}) => {
  const [open, setOpen] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);

  const tableColums = [
    {
      name: 'Sr.No.',
      sortable: false,
      omit: false,
      selector: (_, index) => index + 1 || '-',
    },
    {
      name: 'Patient Name',
      sortable: false,
      omit: false,
      cell: (row) => (
        <CustomTableCell value={`${row?.first_name || ''} ${row?.middle_name || ''} ${row?.family_name || ''}`} />
      ),
    },
    {
      name: 'MRN',
      sortable: false,
      omit: false,
      selector: (row) => row?.patient_mrn || '-',
    },
    {
      name: 'Practitioner',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.doctor_name} />,
      selector: (row) => row?.doctor_name || '-',
    },
    {
      name: 'Package Date',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.create_date ? moment(row?.create_date).format('DD-MM-YYYY') : ''} />,
      selector: (row) => (row?.create_date ? moment(row?.create_date).format('DD-MM-YYYY') : '' || '-'),
    },
    {
      name: 'Package Name',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.services?.map((i) => i?.english_description)?.toString() || '-'} />,
      selector: (row) => row?.services?.map((i) => i?.english_description)?.toString() || '-',
    },
    {
      name: 'Package Amount',
      sortable: false,
      omit: false,
      cell: (row) => row?.grand_total || 0,
      selector: (row) => row?.grand_total || 0,
    },
    {
      name: 'Total Session',
      sortable: false,
      omit: false,
      cell: (row) => row?.quantity || 0,
      selector: (row) => row?.quantity || 0,
    },
    {
      name: 'Consumed',
      sortable: false,
      omit: false,
      cell: (row) => row?.consumed_qty || 0,
      selector: (row) => row?.consumed_qty || 0,
    },
    // {
    //   name: 'Refunded',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.quantity || '-',
    // },
    {
      name: 'Receipt No.',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.receipt_number?.map((i) => i)?.toString() || '-'} />,
      selector: (row) => row?.receipt_number?.map((i) => i)?.toString() || '-',
    },
    {
      name: 'Refunded Amount',
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.receipt_amount),
    },
    {
      name: 'Status',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={handleStatus(row?.status) || '-'} />,
      selector: (row) => handleStatus(row?.status),
    },
    // {
    //   name: 'Refunded Date',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => fNumber(row?.discountAmount),
    // },
  ];

  const visibleColumns = tableColums.filter((column) => !omittedColumns?.includes(column?.name));
  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

  return (
    <>
      <DataTable
        title={filters}
        columns={visibleColumns}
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
        fixedHeaderScrollHeight="75vh"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        pointerOnHover
        customStyles={customStyles}
      />
      <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColums}
        omittedColumns={omittedColumns}
        preDisabled={['From Date', 'Patient Name']}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default PackageRefundReportTable;
