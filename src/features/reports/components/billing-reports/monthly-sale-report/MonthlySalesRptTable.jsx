import React from 'react';
import DataTable from 'react-data-table-component';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';

const MonthlySalesRptTable = ({ tableData, filters, loading, totalRows, handlePerRowsChange, handlePageChange }) => {
  const tableColums = [
    {
      name: 'Month',
      sortable: false,
      omit: false,
      selector: (row) => row?.month || '-',
    },
    {
      name: 'Taxable Sales',
      sortable: false,
      omit: false,
      selector: (row) => row?.taxable_sales || 0,
    },
    {
      name: 'Exempt Sales',
      sortable: false,
      omit: false,
      selector: (row) => row?.exempt_sales || 0,
    },
    {
      name: 'Total Sales',
      sortable: false,
      omit: false,
      selector: (row) => row?.total_sales || 0,
    },
    {
      name: 'Credit Note on Taxable Sales',
      sortable: false,
      omit: false,
      selector: (row) => row?.credit_taxable_sale || 0,
    },
    {
      name: 'Credit Note on Exempt Sales',
      sortable: false,
      omit: false,
      selector: (row) => row?.credit_exempt_sale || 0,
    },
    {
      name: 'Total Credit Notes',
      sortable: false,
      omit: false,
      selector: (row) => row?.total_credit_sales || 0,
    },
    {
      name: 'Vat on Taxable Sales',
      sortable: false,
      omit: false,
      selector: (row) => row?.vat_on_taxable_sale || 0,
    },
    {
      name: 'Vat on Exempt Sales',
      sortable: false,
      omit: false,
      selector: (row) => row?.vat_on_exempt_sale || 0,
    },
    {
      name: 'Total VAT',
      sortable: false,
      omit: false,
      selector: (row) => row?.total_vat_sale || 0,
    },
    {
      name: 'VAT Payable on Sales',
      sortable: false,
      omit: false,
      selector: (row) => row?.vat_payable || 0,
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

export default MonthlySalesRptTable;
