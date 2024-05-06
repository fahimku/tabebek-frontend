import React from 'react';
import { Box, IconButton } from '@mui/material';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import moment from 'moment';
import DeleteIcon from '@mui/icons-material/Delete';
import BreakRecurringTimeTable from './BreakRecurringTimeTable';
import { handleBreakRecurring } from '../config/BreakTimeSlice';
import CustomSwitch from 'src/components/form/CustomSwitch';

const BreakRecurringTableAction = ({ row, index }) => {
  const dispatch = useDispatch();

  return (
    <>
      <IconButton
        disabled={row?.so_transaction || row?.package_transaction}
        onClick={() => {
          dispatch(
            handleBreakRecurring({
              check: 'DELETEMAINITEM',
              index,
            })
          );
        }}
      >
        <DeleteIcon />
      </IconButton>
    </>
  );
};

const BreakRecurringTable = ({ tableData }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { billing_service_order } = roleHasPermissionList;

  const RecurringStatus = ({ row, index }) => {
    return (
      <>
        <CustomSwitch
          value={row?.status}
          onChange={() => {
            dispatch(
              handleBreakRecurring({
                check: 'EDITMAINITEM',
                value: !row.status,
                index,
                target: 'status',
              })
            );
          }}
        />
      </>
    );
  };

  const tableColums = [
    {
      name: 'No.',
      sortable: false,
      omit: false,
      grow: '0',
      minWidth: '3.4rem',
      selector: (_, index) => index + 1 || '-',
    },
    {
      name: 'Date',
      sortable: false,
      omit: false,
      selector: (row) => moment(row?.break_date).format('DD-MM-YYYY') || '-',
    },
    {
      name: 'Day',
      sortable: false,
      omit: false,
      selector: (row) => row?.day || '-',
    },
    {
      name: 'Status',
      sortable: false,
      omit: false,
      selector: (row, index) => <RecurringStatus row={row} index={index} />,
    },
    {
      name: 'Action',
      minWidth: '3.5rem',
      sortable: false,
      omit: false,
      selector: (row, index) => <BreakRecurringTableAction row={row} index={index} />,
    },
  ];

  const ExpandedComponent = React.useCallback(({ data }) => <BreakRecurringTimeTable selectedItem={data} />, []);

  return (
    <>
      <StyledDataTable
        title=""
        columns={tableColums}
        data={tableData}
        direction="auto"
        fixedHeaderScrollHeight="75vh"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        pointerOnHover
        expandableRows
        expandableRowsComponent={ExpandedComponent}
      />
    </>
  );
};

export default BreakRecurringTable;
