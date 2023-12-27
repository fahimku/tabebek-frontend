import React, { useCallback } from 'react';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import ArchivedTableAction from './ArchivedTableAction';
import DataTable from 'react-data-table-component';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';

const ArchivedServicesTable = ({ tableData, filters, totalRows, loading, handlePerRowsChange, handlePageChange }) => {
  const tableColums = [
    {
      name: 'Service Code',
      sortable: false,
      omit: false,
      selector: (row) => row?.code || '',
    },
    {
      name: 'Nphies Code',
      sortable: false,
      omit: false,
      selector: (row) => row?.nphies_code || '',
    },
    {
      name: 'Service Description',
      sortable: false,
      omit: false,
      selector: (row) => row?.english_description || '',
    },
    {
      name: 'Service Type',
      sortable: false,
      omit: false,
      selector: (row) => row?.service_type || '',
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
      cell: (row, index) => <ArchivedTableAction index={index} selectedItem={row} />,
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

export default ArchivedServicesTable;
