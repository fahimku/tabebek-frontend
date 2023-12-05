import React from 'react';
import DataTable from 'react-data-table-component';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  customStyles,
  LinearIndeterminate,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import LevelTableAction from './LevelTableAction';

const LevelTable = ({ filters, tableData }) => {
  const tableColums = [
    {
      name: 'Level No.',
      sortable: false,
      omit: false,
      selector: (row) => row?.level_number,
    },
    {
      name: 'Level',
      sortable: false,
      omit: false,
      selector: (row) => `${row?.level} / ${row?.arabic_level}`,
    },
    {
      name: 'Level Length',
      sortable: false,
      omit: false,
      selector: (row) => row?.length,
    },

    {
      name: 'Action',
      cell: (row) => <LevelTableAction row={row} />,
      allowOverflow: true,
      button: true,
      width: '56px',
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
        progressComponent={<LinearIndeterminate />}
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

export default LevelTable;
