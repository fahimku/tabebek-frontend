import React, { useState } from 'react';
import DataTable from 'react-data-table-component';
import { Box } from '@mui/material';
import { useDispatch } from 'react-redux';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { ConvertUsersToEmp } from '../../../config/DimentionsApi';
import { toast } from 'react-toastify';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';

const UserListTable = ({ usersList, close, fetchList }) => {
  const dispatch = useDispatch();
  const [selectedRows, setSelectedRows] = useState([]);

  const handleRowSelected = (currentRowsSelected) => {
    setSelectedRows(currentRowsSelected.selectedRows);
  };
  const tableColums = [
    {
      name: 'Sr#',
      sortable: false,
      omit: false,
      width: '6%',
      selector: (_, index) => `${index + 1}.`,
    },
    {
      name: 'Employee ID',
      sortable: false,
      omit: false,
      selector: (row) => row?.employee_id,
    },
    {
      name: 'Name',
      sortable: false,
      omit: false,
      selector: (row) => row?.name,
    },
    {
      name: 'Other Name',
      sortable: false,
      omit: false,
      selector: (row) => row?.other_name,
    },
  ];

  const handleSubmit = () => {
    let selectedIds = [];
    selectedIds = selectedRows.map((e) => e.id);
    if (selectedIds.length === 0) {
      toast.info('There is no selected users to convert! ');
      return;
    }
    let body = {
      user_ids: selectedIds,
    };
    dispatch(ConvertUsersToEmp(body))
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          fetchList();
          close();
        }
      });
  };

  return (
    <>
      <DataTable
        // title="Users List"
        columns={tableColums}
        data={usersList}
        pagination
        paginationTotalRows={usersList?.length}
        paginationComponent={CustomTablePagination}
        defaultSortFieldId={1}
        direction="auto"
        fixedHeaderScrollHeight="600px"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        pointerOnHover
        selectableRows
        onSelectedRowsChange={handleRowSelected}
        customStyles={customStyles}
      />
      {usersList?.length !== 0 && (
        <Box sx={{ display: 'flex', justifyContent: 'end' }}>
          <MuiSubmitBtn type="submit" onClick={() => handleSubmit()} width="5.5rem" height="2.2rem" text="Convert" />
        </Box>
      )}
    </>
  );
};

export default UserListTable;
