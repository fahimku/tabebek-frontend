import React from 'react';
import DataTable from 'react-data-table-component';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import ActiveTempNoteAction from './ActiveTempNoteAction';
import { useNavigate } from 'react-router-dom';
import { Box } from '@mui/material';

const ActiveTempNoteTable = ({
  tableData,
  filters,
  loading,
  totalRows,
  handlePerRowsChange,
  handlePageChange,
  fetchList,
}) => {
  const navigate = useNavigate();

  const tableColums = [
    {
      name: 'Name',
      sortable: false,
      omit: false,

      selector: (row) => (
        <Box className="styledLink" onClick={() => navigate(`/forms/update-treatement-note/${row.id}`)}>
          {row?.name}
        </Box>
      ),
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
      cell: (row) => <ActiveTempNoteAction selectedId={row?.id} fetchList={fetchList} />,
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

export default ActiveTempNoteTable;
