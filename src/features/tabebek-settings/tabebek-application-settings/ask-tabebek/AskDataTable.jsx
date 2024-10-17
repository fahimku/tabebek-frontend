import React from 'react';
import DataTable from 'react-data-table-component';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';

const AskDataTable = ({ tableData, loading, totalRows, handlePerRowsChange, handlePageChange }) => {
  const tableColums = [
    // {
    //   name: 'Date',
    //   sortable: false,
    //   omit: false,
    //   cell: (row) => {
    //     return (
    //       <Box className="styledLink" onClick={() => handleEdit(row)}>
    //         {row?.create_date ? moment(row?.create_date).format('DD-MM-YYYY') : ''}
    //       </Box>
    //     );
    //   },
    //   selector: (row) => (row?.create_date ? moment(row?.create_date).format('DD-MM-YYYY') : ''),
    // },
    // {
    //   name: 'Action',
    //   cell: (row) => <PendingApprovalTableAction selectedItem={row} />,
    //   allowOverflow: true,
    //   button: true,
    // },
  ];

  return (
    <>
      <DataTable
        title=""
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

export default AskDataTable;
