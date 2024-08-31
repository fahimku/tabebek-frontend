import React from 'react';
import DataTable from 'react-data-table-component';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import ArchiveTempNoteAction from './ArchiveTempNoteAction';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';

const ArchiveTempNoteTable = ({ tableData, loading, totalRows, handlePerRowsChange, handlePageChange, fetchList }) => {
  const tableColums = [
    {
      name: 'Name',
      sortable: false,
      omit: false,

      selector: (row) => row?.name,
      cell: (row) => <CustomTableCell value={row?.name} />,
    },
    {
      name: 'Template Type',
      sortable: false,
      omit: false,
      selector: (row) => row?.template_type || '-',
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
