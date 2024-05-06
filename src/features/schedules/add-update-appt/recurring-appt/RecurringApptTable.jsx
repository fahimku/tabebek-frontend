import React, { useEffect, useState } from 'react';
import { Box, IconButton, Typography } from '@mui/material';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import moment from 'moment';
import DeleteIcon from '@mui/icons-material/Delete';
import { handleAptRecurring } from '../config/AddUpdateApptSlice';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
// import MuiModal from 'src/components/ui/MuiModal';
// import { t } from 'i18next';

const RecurringApptTableAction = ({ row, index }) => {
  const dispatch = useDispatch();

  // const [isConfirm, setIsConfirm] = useState(false);
  // const [openDelete, setOpenDelete] = useState(false);

  // useEffect(() => {
  //   if (isConfirm) {
  //     dispatch(
  //       handleAptRecurring({
  //         check: 'DELETE',
  //         dIndex: index,
  //       })
  //     );
  //     setIsConfirm(false);
  //     setOpenDelete(false);
  //   }
  // }, [isConfirm]); 

  return (
    <>
      <IconButton
        disabled={row?.so_transaction || row?.package_transaction}
        onClick={() => {
          // setOpenDelete(true);
          dispatch(
            handleAptRecurring({
              check: 'DELETE',
              dIndex: index,
            })
          );
        }}
      >
        <DeleteIcon />
      </IconButton>
      {/* <MuiModal open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
        <Typography align="center" fontSize={18}>
          {t('delete_confirmation_msg')}
        </Typography>
      </MuiModal> */}
    </>
  );
};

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
      grow: '0',
      minWidth: '3.4rem',
      selector: (_, index) => index + 1 || '-',
    },
    {
      name: 'Practitioner',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.practitioner_name || '-'} />,
      // cell: (row) => {
      //   return row?.isAvailable ? (
      //     <CustomTableCell value={row?.practitioner_name || '-'} />
      //   ) : (
      //     <CustomTableCell value={<del>row?.practitioner_name</del> || '-'} />
      //   );
      // },
      selector: (row) => row?.practitioner_name || '-',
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
    {
      name: 'Action',
      sortable: false,
      omit: false,
      selector: (row, index) => <RecurringApptTableAction row={row} index={index} />,
    },
  ];

  // const handleRowSelected = React.useCallback((state) => {
  //   if (state?.selectedRows?.length > 0) {
  //     dispatch(
  //       handleAptRecurring({
  //         check: 'CHECKEDIDS',
  //         list: state?.selectedRows?.map((_, index) => index),
  //       })
  //     );
  //   }
  // }, []);

  // const selectedRow = React.useCallback((row) => row?.isAvailable, []);

  return (
    <>
      <StyledDataTable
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
        // selectableRowSelected={selectedRow}
        // selectableRows
        // onSelectedRowsChange={handleRowSelected}
      />
    </>
  );
};

export default RecurringApptTable;
