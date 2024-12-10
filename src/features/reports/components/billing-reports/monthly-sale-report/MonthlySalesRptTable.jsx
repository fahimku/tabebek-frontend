import React from 'react';
import DataTable from 'react-data-table-component';
import DataTablePagination from 'src/components/ui/DataTablePagination';

import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { t } from 'i18next';

const MonthlySalesRptTable = ({ tableData, loading, totalRows, handlePerRowsChange, handlePageChange }) => {
  const tableColums = [
    {
      name: t('month'),
      sortable: false,
      omit: false,
      selector: (row) => row?.month || '-',
    },
    {
      name: t('taxable_sales'),
      sortable: false,
      omit: false,
      selector: (row) => row?.taxable_sales || 0,
    },
    {
      name: t('exempt_sales'),
      sortable: false,
      omit: false,
      selector: (row) => row?.exempt_sales || 0,
    },
    {
      name: t('total_sales'),
      sortable: false,
      omit: false,
      selector: (row) => row?.total_sales || 0,
    },
    {
      name: t('credit_note_on_taxable_sales'),
      sortable: false,
      omit: false,
      selector: (row) => row?.credit_taxable_sale || 0,
    },
    {
      name: t('credit_note_on_exempt_sales'),
      sortable: false,
      omit: false,
      selector: (row) => row?.credit_exempt_sale || 0,
    },
    {
      name: t('total_credit_notes'),
      sortable: false,
      omit: false,
      selector: (row) => row?.total_credit_sales || 0,
    },
    {
      name: t('vat_on_taxable_sales'),
      sortable: false,
      omit: false,
      selector: (row) => row?.vat_on_taxable_sale || 0,
    },
    {
      name: t('vat_on_exempt_sales'),
      sortable: false,
      omit: false,
      selector: (row) => row?.vat_on_exempt_sale || 0,
    },
    {
      name: t('tota_vat'),
      sortable: false,
      omit: false,
      selector: (row) => row?.total_vat_sale || 0,
    },
    {
      name: t('vat_payable_on_sales'),
      sortable: false,
      omit: false,
      selector: (row) => row?.vat_payable || 0,
    },
  ];

  return (
    <>
      <DataTable
        title=""
        columns={tableColums}
        data={tableData}
        pagination
        paginationComponent={DataTablePagination}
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
    </>
  );
};

export default MonthlySalesRptTable;
