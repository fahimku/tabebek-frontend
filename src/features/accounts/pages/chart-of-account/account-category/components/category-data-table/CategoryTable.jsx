import { IconButton, MenuItem, Tooltip } from '@mui/material';
import React, { useMemo, useState } from 'react';
import DataTable from 'react-data-table-component';
import {
  customStyles,
  LinearIndeterminate,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';

import CategoryTableAction from './CategoryTableAction';
import DataTablePagination from 'src/components/ui/DataTablePagination';

const CategoryTable = ({ tableData, filters, setShow, setItem, handleEdit }) => {
  const tableColums = useMemo(() => [
    {
      name: 'SL No',
      sortable: false,
      width: '10%',
      omit: false,
      selector: (row, index) => {
        return index + 1;
      },
    },
    // {
    //   name: ' Account Type ',
    //   sortable: false,
    //   omit: false,
    //    selector: (row) => row?.account_category,
    // },
    {
      name: 'Account Type',
      sortable: false,
      omit: false,
      selector: (row) => {
        return (
          <>
            {row?.account_category}
            {' / '} {row?.arabic_account_category}
          </>
        );
      },
    },
    // {
    //   name: ' Account Type (Arabic)',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.arabic_account_category,
    // },
    {
      name: 'Parent Account Type',
      sortable: false,
      omit: false,
      selector: (row) =>
        (row?.parent_category_information && row?.parent_category_information.account_category) || 'N/A',
    },

    {
      name: 'Action',
      cell: (row) => (
        <CategoryTableAction handleEdit={(row) => handleEdit(row)} setShow={setShow} row={row} setItem={setItem} />
      ),
      allowOverflow: true,
      button: true,
      width: '56px',
    },
  ]);

  return (
    <>
      <DataTable
        title={filters}
        columns={tableColums}
        data={tableData}
        pagination
        paginationComponent={DataTablePagination}
        progressComponent={<LinearIndeterminate />}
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

export default CategoryTable;
