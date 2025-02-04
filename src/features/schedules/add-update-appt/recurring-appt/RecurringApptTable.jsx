import React, { useEffect, useState } from 'react';
import { Box, Button, IconButton, MenuItem, Typography } from '@mui/material';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import moment from 'moment';
import DeleteIcon from '@mui/icons-material/Delete';
import { handleAptRecurring, handleChangeAppointmentStatus } from '../config/AddUpdateApptSlice';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import MuiChip from 'src/components/form/MuiChip';
import { t } from 'i18next';
import DropDown from 'src/components/ui/DropDown';
import { handleStatus } from 'src/features/billing-new/service-orders/service-order-table';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
// import MuiModal from 'src/components/ui/MuiModal';
// import { t } from 'i18next';

const RecurringApptTableAction = ({ row, index }) => {
  const dispatch = useDispatch();
  const isDisabled = row?.so_transaction || row?.package_transaction || row?.appointment_status === 'Cancelled';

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
        disabled={isDisabled}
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

const RecurringApptTable = ({ watch , control}) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { singleApptData, recurringList } = useSelector((state) => state.AddUpdateApptSlice);
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { billing_service_order } = roleHasPermissionList;
  const { apptStatusList, appointmentAvaliablity } = useSelector((state) => state.AddUpdateApptSlice);
    const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const idsStatusArray = logedinBusinessunitList[0]?.allow_appointment_status?.split(',')?.map(Number);
  const filteredStatusArray = apptStatusList.filter((item) => idsStatusArray?.includes(item?.id));
  
  console.log(appointmentAvaliablity);

  const RecurringStatus = ({ row }) => {
    const bgC = !row?.isAvailable ? 'rgba(255, 86, 48, 0.16)' : 'rgba(34, 197, 94, 0.16)';
    return (
      <MuiChip
        color={row?.isAvailable ? '#00be38' : 'red'}
        bgColor={bgC}
        label={row?.isAvailable ? 'Available' : 'Not Available'}
      />
    );
  };

  

  const handleAppointmentStatus = (newValue, index) => {
    dispatch(handleChangeAppointmentStatus({
      index,
      data:newValue
    }))
  }


  const tableColums = [
    {
      name: t('no'),
      sortable: false,
      omit: false,
      grow: '0',
      minWidth: '3.4rem',
      selector: (_, index) => index + 1 || '-',
    },
    {
      name: t('practitioner'),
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
      name: t('date'),
      sortable: false,
      omit: false,
      selector: (row) => moment(row?.date).format('DD-MM-YYYY') || '-',
    },
    {
      name: t('start_time'),
      sortable: false,
      omit: false,
      selector: (row) => row?.start_time || '-',
    },
    {
      name: t('end_time'),
      sortable: false,
      omit: false,
      selector: (row) => row?.end_time || '-',
    },
    {
      name: t("Appt. Status"),
      sortable: false,
      omit: false,
      cell: (row, index) => {
        const data = apptStatusList?.filter(item => item?.id === row?.appointment_status);
        console.log(row, row?.appointment_status)
        return (
          (
            <MuiAutoComplete
              name="appointment_status"
              list={apptStatusList}
              getOptionLabel={(option) => option?.name || ""}
              value={data || watch("appointment_status")}
              disabled={!singleApptData?.id}
              changehandler={newValue => handleAppointmentStatus(newValue, index)}
              control={control}
            />
          )
        )
      },
      minWidth:"16rem"
    },
    {
      name: t('status'),
      sortable: false,
      omit: false,
      selector: (row) => <RecurringStatus row={row} />,
    }, 
    {
      name: t('action'),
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

