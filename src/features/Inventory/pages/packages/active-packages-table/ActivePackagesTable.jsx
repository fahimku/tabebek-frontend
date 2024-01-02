import React, { useCallback } from 'react';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import ActiveTableAction from './ActiveTableAction';
import DataTable from 'react-data-table-component';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import { getDateFormate } from 'src/constants/helper';

const ActivePackagesTable = ({ tableData, filters, totalRows, loading, handlePerRowsChange, handlePageChange }) => {
  const tableColums = [
    {
      name: 'Package Code',
      sortable: false,
      omit: false,
      selector: (row) => row?.code || '',
    },
    {
      name: 'Other Code',
      sortable: false,
      omit: false,
      selector: (row) => row?.nphies_code || '',
    },
    {
      name: 'Description',
      sortable: false,
      omit: false,
      selector: (row) => row?.english_description || '',
    },
    {
      name: 'Start Date',
      sortable: false,
      omit: false,
      selector: (row) => (row?.start_date ? getDateFormate(new Date(row?.start_date)) : ''),
    },
    {
      name: 'End Date',
      sortable: false,
      omit: false,
      selector: (row) => (row?.end_date ? getDateFormate(new Date(row?.end_date)) : ''),
    },
    {
      name: 'Classification',
      sortable: false,
      omit: false,
      selector: (row) => row?.classification_information?.name || '',
    },
    {
      name: 'Price',
      sortable: false,
      omit: false,
      selector: (row) => row?.price || '',
    },
    {
      name: 'Action',
      cell: (row, index) => <ActiveTableAction index={index} selectedItem={row} />,
      allowOverflow: true,
      button: true,
    },
  ];

  const handleRowSelected = useCallback((state) => {
    // dispatch(
    //   handleCreateInvTable({
    //     check: 'checkUnCheckList',
    //     selectedRows: state.selectedRows,
    //   })
    // );
    // dispatch(
    //   handleCreateInvTable({
    //     check: 'cashEdit',
    //   })
    // );
  }, []);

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
        direction="auto"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        pointerOnHover
        onSelectedRowsChange={handleRowSelected}
        selectableRows
        // selectableRowsNoSelectAll={true}
        // selectableRowSelected={isSelectedRows}
        customStyles={customStyles}
      />
    </>
  );
};

export default ActivePackagesTable;
