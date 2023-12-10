import React from 'react';
import DataTable from 'react-data-table-component';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import PatientDeletionFilesAction from './PatientDeletionFilesAction';

const PatientTempFilesTable = ({
  loading,
  filters,
  totalRows,
  tableData,
  handlePageChange,
  handlePerRowsChange,
  fetchList,
}) => {
  const tableColums = [
    {
      name: 'Patient',
      sortable: false,
      omit: false,
      width: '30%',
      selector: (row) => {
        `${row?.patient_temp_mrn} - ${row?.name || ''}`;
      },
    },
    {
      name: 'Gender',
      sortable: false,
      omit: false,
      selector: (row) => row?.gender,
    },
    {
      name: 'Phone',
      sortable: false,
      omit: false,
      selector: (row) => row?.phone,
    },
    {
      name: 'Nationality',
      sortable: false,
      omit: false,
      selector: (row) => row?.nationality,
    },
    {
      name: 'Date Of Birth',
      sortable: false,
      omit: false,
      selector: (row) => row?.date_of_birth,
    },
    // {
    //   name: 'Action',
    //   sortable: false,
    //   omit: false,
    //   cell: (row) => <PatientDeletionFilesAction size="small" row={row} fetchList={fetchList} />,
    // },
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

export default PatientTempFilesTable;
