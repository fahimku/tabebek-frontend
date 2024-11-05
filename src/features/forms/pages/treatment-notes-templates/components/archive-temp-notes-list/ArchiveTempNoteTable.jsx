import React from 'react';
import DataTable from 'react-data-table-component';

import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import ArchiveTempNoteAction from './ArchiveTempNoteAction';
import DataTablePagination from 'src/components/ui/DataTablePagination';

const ArchiveTempNoteTable = ({
  tableData,
  filters,
  loading,
  totalRows,
  handlePerRowsChange,
  handlePageChange,
  fetchList,
}) => {
  const tableColums = [
    {
      name: 'Name',
      sortable: false,
      omit: false,
      selector: (row) => row?.name || '',
    },
    {
      name: 'No. of sections',
      sortable: false,
      omit: false,
      selector: (row) => row?.section_count || '',
    },
    {
      name: 'No. of questions',
      sortable: false,
      omit: false,
      selector: (row) => row?.question_count || '',
    },
    {
      name: 'Action',
      cell: (row) => <ArchiveTempNoteAction selectedId={row?.id} fetchList={fetchList} />,
      allowOverflow: true,
      button: true,
    },
  ];

  return (
    <>
      <DataTable
        title={filters}
        columns={tableColums}
        data={tableData}
        pagination
        paginationServer
        paginationTotalRows={totalRows}
        paginationComponent={DataTablePagination}
        progressPending={loading}
        progressComponent={<LinearIndeterminate />}
        onChangeRowsPerPage={handlePerRowsChange}
        onChangePage={handlePageChange}
        //  defaultSortFieldId={1}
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

export default ArchiveTempNoteTable;
