import React, { useState } from 'react';
import DataTable from 'react-data-table-component';
import { Box, Tooltip, Typography } from '@mui/material';
import { dataTableStyle } from 'src/services/shared/sharedStyle';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import moment from 'moment';
import { handleAptRecurring } from '../config/AddUpdateApptSlice';

const RecurringApptTable = ({ watch }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { aptRecurringweek, recurringList } = useSelector((state) => state.AddUpdateApptSlice);
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { billing_service_order } = roleHasPermissionList;

  const RecurringStatus = ({ row }) => {
    return (
      <>
        <CustomTableCell
          value={
            <Box
              sx={{
                color: row?.isAvailable ? '#00be38' : 'red',
              }}
            >
              {row?.isAvailable ? 'Available' : 'Not Available' || '-'}
            </Box>
          }
        />
      </>
    );
  };

  const tableColums = [
    {
      name: 'No.',
      sortable: false,
      omit: false,
      maxWidth: '4rem',
      minWidth: '4rem',
      selector: (_, index) => index + 1 || '-',
    },
    {
      name: 'Practitioner',
      sortable: false,
      omit: false,
      selector: (row) => <CustomTableCell value={row?.practitioner_name || '-'} />,
    },
    {
      name: 'Date',
      sortable: false,
      omit: false,
      selector: (row) => moment(row?.date).format('DD-MM-YYYY') || '-',
    },
    {
      name: 'Start Time',
      sortable: false,
      omit: false,
      selector: (row) => row?.start_time || '-',
    },
    {
      name: 'End Time',
      sortable: false,
      omit: false,
      selector: (row) => row?.end_time || '-',
    },
    {
      name: 'Status',
      sortable: false,
      omit: false,
      selector: (row) => <RecurringStatus row={row} />,
    },
  ];

  const handleRowSelected = React.useCallback((state) => {
    if (state?.selectedRows?.length > 0) {
      console.log('state.selectedRows1');
      dispatch(
        handleAptRecurring({
          check: 'CHECKEDIDS',
          list: state?.selectedRows?.map((_, index) => index),
        })
      );
    } else {
      // console.log('state.selectedRows2');
      // var arr = [];
      // recurringList?.map((i, index) => {
      //   if (i?.isAvailable) arr.push(index);
      // });
      // dispatch(
      //   handleAptRecurring({
      //     check: 'CHECKEDIDS',
      //     list: arr,
      //   })
      // );
    }
  }, []);

  const selectedRow = React.useCallback((row) => row?.isAvailable, []);

  return (
    <>
      <DataTable
        title=""
        columns={tableColums}
        data={recurringList}
        direction="auto"
        fixedHeaderScrollHeight="75vh"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        pointerOnHover
        selectableRowSelected={selectedRow}
        selectableRows
        onSelectedRowsChange={handleRowSelected}
        customStyles={dataTableStyle}
      />
    </>
  );
};

export default RecurringApptTable;
