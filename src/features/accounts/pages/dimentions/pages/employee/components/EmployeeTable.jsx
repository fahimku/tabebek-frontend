import { useState } from 'react';
import DataTable from 'react-data-table-component';
import { TextField } from '@mui/material';
import { debounceFunc } from 'src/constants/helper';

import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import EmployeeTableAction from './EmployeeTableAction';

import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';

function EmployeeTable({ tableData, loading, totalRows, handlePerRowsChange, handlePageChange }) {
  // states
  const [searchTerm, setSearchTerm] = useState('');

  const tableColums = [
    {
      name: 'Employee ID',
      sortable: false,
      omit: false,
      selector: (row) => (row?.user_information ? row?.user_information?.employee_id : row?.employee_id || '-'),
    },
    {
      name: 'Name',
      sortable: false,
      omit: false,
      selector: (row) => (row?.user_information ? row?.user_information?.name : row?.name || '-'),
    },
    {
      name: 'Other Name',
      sortable: false,
      omit: false,
      selector: (row) => (row?.user_information ? row?.user_information?.other_name : row?.other_name || '-'),
    },
    {
      name: 'National ID',
      sortable: false,
      omit: false,
      selector: (row) => (row?.user_information ? row?.user_information?.national_id : row?.national_id || '-'),
    },
    {
      name: 'Action',
      allowOverflow: true,
      button: true,
      cell: (row) => <EmployeeTableAction row={row} />,
    },
  ];

  return (
    <>
      <TextField
        label="Search"
        disabled={loading}
        variant="outlined"
        size="small"
        placeholder={'Search Employees...'}
        sx={{ my: '.5rem', width: { md: '80%', xs: '100%' } }}
        fullWidth
        value={searchTerm}
        // onChange={debounceFunc((event) => {
        //   setSearchTerm(event.target.value);
        // }, 100)}
        onChange={(event) => {
          setSearchTerm(event.target.value);
        }}
        InputLabelProps={{
          shrink: true,
        }}
      />
      <DataTable
        // title={filters}
        columns={tableColums}
        data={tableData}
        pagination
        paginationServer
        paginationTotalRows={totalRows}
        paginationComponent={CustomTablePagination}
        progressPending={loading}
        progressComponent={<></>}
        onChangeRowsPerPage={handlePerRowsChange}
        onChangePage={handlePageChange}
        defaultSortFieldId={1}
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
}

export default EmployeeTable;
