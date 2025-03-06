import React from 'react';
import DataTable from 'react-data-table-component';

import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import ArchiveTempNoteAction from './ArchiveTempNoteAction';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { t } from 'i18next';

const ArchiveTempNoteTable = ({ tableData, loading, totalRows, handlePerRowsChange, handlePageChange, fetchList }) => {
  const tableColums = [
    {
      name: t('Code'),
      sortable: false,
      omit: false,
      selector: (row) => row?.template_code ?? '-',
    },
    {
      name: t('name'),
      sortable: false,
      omit: false,

      selector: (row) => row?.name,
      cell: (row) => <CustomTableCell value={row?.name} />,
    },
    {
      name: t('template_type'),
      sortable: false,
      omit: false,
      selector: (row) => row?.template_type || '-',
    },

    {
      name: t('Sections'),
      sortable: false,
      omit: false,
      selector: (row) => row?.section_count || '',
    },
    {
      name: t('Questions'),
      sortable: false,
      omit: false,
      selector: (row) => row?.question_count || '',
    },
    {
      name: t('action'),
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
