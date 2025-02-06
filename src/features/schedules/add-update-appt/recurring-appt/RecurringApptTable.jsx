import React, { useEffect, useState } from 'react';
import { Autocomplete, Box, Button, IconButton, MenuItem, TextField, Typography } from '@mui/material';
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
// import MuiModal from 'src/components/ui/MuiModal';
// import { t } from 'i18next';

const RecurringApptTableAction = ({ row, index }) => {
  const dispatch = useDispatch();
  const { singleApptData, recurringList } = useSelector((state) => state.AddUpdateApptSlice);
  
  const isDisabled = singleApptData?.recuring_appointment?.appointments?.some(recurringItem => recurringItem.id === row.id) ||
    row?.so_transaction ||
    row?.package_transaction ||
    row?.appointment_status === 'Cancelled';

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

const RecurringApptTable = ({ watch, control }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { singleApptData, recurringList } = useSelector((state) => state.AddUpdateApptSlice);
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { billing_service_order } = roleHasPermissionList;
  const { apptStatusList, appointmentAvaliablity } = useSelector((state) => state.AddUpdateApptSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
 
  const apptStatusData = apptStatusList?.filter(item => item?.name !== "Rescheduled" && item?.name !== "Cancelled")
  
  

  console.log(recurringList);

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

          name: 'Appt. Status',
          omit: apptStatusList && apptStatusList?.length ? false : true,
    
          // selector: (row) => row?.speciality || '',
      cell: (row, index) => {
          console.log(row)
        return (
              <Box width={'100%'}>
                <Autocomplete
                  name="appointment_status"
                  label={t('')}
                  fullWidth
              value={row?.appt_status_information || watch("appointment_status")}
                  disableClearable={true}
                  disabled={!singleApptData?.recuring_appointment?.appointments?.some(recurringItem => recurringItem.id === row.id)}
                  options={apptStatusData || []}
                  isOptionEqualToValue={(option, value) => option?.id === value?.id}
                  getOptionLabel={(option) => option?.name || ''}
                  renderOption={(props, option) => (
                    <li {...props} key={option.name}>
                      {option?.name}
                    </li>
                  )}
                  renderInput={(params) => <TextField {...params} label="" variant="outlined" focused size="small" />}
                  onChange={(_, newValue) => {
                    dispatch(handleChangeAppointmentStatus({ check:"CHANGE_APPT_STATUS" ,newValue, index }));
      
                  }}
                />
              </Box>
            );
          },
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
