import React from 'react';
import DataTable from 'react-data-table-component';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';

const AgingTable = ({ tableData, filters, titles, loading, totalRows, handlePerRowsChange, handlePageChange }) => {
  //   const dynamicCols = titles?.map((item) => {
  //     return {
  //       name: 'Performa No.',
  //       sortable: false,
  //       omit: false,
  //       selector: (row) => row?.performa_number || '-',
  //     };
  //   });
  //   console.log(dynamicCols);

  const tableColums = [
    {
      name: 'Performa No.',
      sortable: false,
      omit: false,
      selector: (row) => row?.performa_number || '-',
    },
    {
      name: 'Date',
      sortable: false,
      omit: false,
      //   selector: (row) => console.log(row),
    },
    {
      name: (row, index) => titles[index],
      sortable: false,
      omit: false,
      //   selector: (row) => console.log(row),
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

export default AgingTable;
