import React from 'react';
import DataTable from 'react-data-table-component';

import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import ActiveTempNoteAction from './ActiveTempNoteAction';
import { useNavigate } from 'react-router-dom';
import { Box } from '@mui/material';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { t } from 'i18next';

const ActiveTempNoteTable = ({ tableData, loading, totalRows, handlePerRowsChange, handlePageChange, fetchList }) => {
  const navigate = useNavigate();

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

      selector: (row) => (
        <Box className="styledLink" onClick={() => navigate(`/forms/update-treatement-note/${row.id}`)}>
          {row?.name}
        </Box>
      ),
      cell: (row) => (
        <CustomTableCell
          value={
            <Box className="styledLink" onClick={() => navigate(`/forms/update-treatement-note/${row.id}`)}>
              {row?.name}
            </Box>
          }
        />
      ),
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
      name: t('Assigned Status'),
      sortable: false,
      omit: false,
      selector: (row) => row?.signed_status ? "Yes" : "No" || '',
    },
    {
      name: t('action'),
      cell: (row) => <ActiveTempNoteAction selectedId={row?.id} fetchList={fetchList} />,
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

export default ActiveTempNoteTable;
