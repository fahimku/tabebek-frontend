import { Tooltip, Typography } from '@mui/material';
import React from 'react';
import DataTable from 'react-data-table-component';
import { useNavigate } from 'react-router-dom';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import PatientFilesAction from './PatientFilesAction';

const PatientFilesTable = ({
  loading,
  filters,
  totalRows,
  tableData,
  handlePageChange,
  handlePerRowsChange,
  fetchList,
}) => {
  const navigate = useNavigate();
  const tableColums = [
    {
      name: 'Patient',
      sortable: false,
      omit: false,
      width: '30%',
      cell: (row) => {
        return (
          <Typography
            component="p"
            sx={{
              fontSize: '14px',
              fontWeight: '600',
              ':hover': {
                color: (t) => t.palette.primary.main,
                cursor: 'pointer',
              },
            }}
            onClick={() => navigate(`update/${row?.id}`)}
          >
            <Tooltip placement="left" title={`${row?.patient_mrn} - ${row?.name || ''}`}>
              <span>{`${row?.patient_mrn} - ${row?.name || ''}`}</span>
            </Tooltip>
          </Typography>
        );
      },
      selector: (row) => {
        `${row?.patient_mrn} - ${row?.name || ''}`;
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
    {
      name: 'Action',
      sortable: false,
      omit: false,
      cell: (row) => <PatientFilesAction size="small" row={row} fetchList={fetchList} />,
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

export default PatientFilesTable;
