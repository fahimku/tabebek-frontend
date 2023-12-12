import React from 'react';
import DataTable from 'react-data-table-component';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';

const ApptClassTable = (tableData, filters, loading, totalRows, handlePerRowsChange, handlePageChange) => {
  const tableColums = [
    {
      name: 'Invoice No.',
      sortable: true,
      omit: false,
      // selector: (row) => row?.invoice_number || '-',
    },
    {
      name: 'Action',
      // cell: (row) => 'sdfasdf,',
      allowOverflow: true,
      button: true,
    },
  ];
  return (
    <>
      <DataTable
        // title={filters}
        columns={tableColums}
        data={[1,2,3]}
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

export default ApptClassTable;
