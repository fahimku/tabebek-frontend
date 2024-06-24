import React from 'react';
import DataTable from 'react-data-table-component';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import CompletedApprovalTableAction from './CompletedApprovalTableAction';

const CompletedApprovalTable = ({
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
      name: 'SR.',
      sortable: false,
      omit: false,
      selector: (_, index) => index + 1 || '',
    },
    {
      name: 'Date',
      sortable: false,
      omit: false,
      selector: (row) => row?.section_count || '',
    },
    {
      name: 'Approval Number',
      sortable: false,
      omit: false,
      selector: (row) => row?.section_count || '',
    },
    {
      name: 'Invoice Number',
      sortable: false,
      omit: false,
      selector: (row) => row?.section_count || '',
    },
    {
      name: 'Patient',
      sortable: false,
      omit: false,
      selector: (row) => row?.question_count || '',
    },
    {
      name: 'Practitioner',
      sortable: false,
      omit: false,
      selector: (row) => row?.question_count || '',
    },
    {
      name: 'Insurance Company',
      sortable: false,
      omit: false,
      selector: (row) => row?.question_count || '',
    },
    {
      name: 'Status',
      sortable: false,
      omit: false,
      selector: (row) => row?.question_count || '',
    },
    {
      name: 'Action',
      cell: (row) => <CompletedApprovalTableAction selectedItem={row} />,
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

export default CompletedApprovalTable;
