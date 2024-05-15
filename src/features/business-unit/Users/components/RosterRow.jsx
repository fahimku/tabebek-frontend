import React from 'react';
import { useDispatch } from 'react-redux';
import {
  HandleClinicalRosterArr,
  HandleClinicalRoster,
  HandleClinicalCustomRosterArr,
  handleRosterActivityLogs,
} from '../config/UsersSlice';
import { GetAssistance } from '../config/UsersApi';
import { Button, TableRow, TableCell, TextField, Box, Chip } from '@mui/material';
import MuiMultiSelect from '../../../../components/form/MuiMultiselect';
import { toast } from 'react-toastify';
import { t } from 'i18next';
import { useState } from 'react';
import Collapse from '@mui/material/Collapse';
import IconButton from '@mui/material/IconButton';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import { iconStyle } from '../../../comapny-profile/profile.style';

import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableHead from '@mui/material/TableHead';
import Typography from '@mui/material/Typography';
import { getDayOfWeek } from 'src/utils/getWeekDay';
import { convertTo12HourFormat } from 'src/utils/convertTo12HourFormat';
import BorderColorIcon from '@mui/icons-material/BorderColor';
import DeleteIcon from '@mui/icons-material/Delete';
import MuiModal from 'src/components/ui/MuiModal';
import { useEffect } from 'react';
import MuiButton from 'src/components/form/MuiButton';
import BreakTimesDialog from './BreakTimesDialog';
import moment from 'moment';

import CustomTimeField from 'src/components/form/CustomTimeField';
import { numberTimeFormat } from 'src/utils/formatTime';
import CustomSwitch from 'src/components/form/CustomSwitch';
import { useSelector } from 'react-redux';

const tableInputStyle = {
  width: '7rem',
  '& .MuiOutlinedInput-input': {
    textAlign: 'center',
  },
  '.MuiOutlinedInput-notchedOutline': {
    border: 'none',
  },
  '& :hover': {
    background: (t) => t.palette.primary.main,
    color: (t) => t.palette.common.white,
    borderRadius: '5px',
  },
};

const RosterRow = ({
  item,
  index,
  handleStartEndDate,
  handleAssistance,
  assistanceList,
  appointmentBreak,
  userRoomList,
  customRoster,
  setBannedDates,
  setBannedTimes,
  clinic_timing_id,
}) => {
  const dispatch = useDispatch();
  // console.log('clinic_timing_id', clinic_timing_id);

  const [isConfirmDelete, setIsConfirmDelete] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [customRosterRow, setCustomRosterRow] = useState({});

  const [openBreakTimesDialog, setOpenBreakTimesDialog] = useState({ open: false, index: index });
  const [isConfirmBreakTimes, setIsConfirmBreakTimes] = useState(false);

  const [selectedItem, setSelectedItem] = useState(item);
  const [isCustom, setIsCustom] = useState(false);

  const { userData } = useSelector((state) => state.AuthSlice);
  const { singleRoster, rosterOld } = useSelector((state) => state.UsersSlice);

  useEffect(() => {
    if (isConfirmDelete) {
      setIsConfirmDelete(false);
      setOpenDelete(false);
      const newCustomRoster = [...customRoster];
      let index = newCustomRoster.findIndex(
        (obj) =>
          obj.roster_date === customRosterRow.roster_date &&
          obj.start_time === customRosterRow.start_time &&
          obj.end_time === customRosterRow.end_time
      );

      if (index !== -1) {
        newCustomRoster.splice(index, 1);
      }

      setBannedDates((prev) => {
        return prev.filter((date) => moment(date).format('DD-MM-YYYY') !== customRosterRow.roster_date);
      });
      dispatch(HandleClinicalRoster({ name: 'custom_roster', value: newCustomRoster }));
    }
  }, [isConfirmDelete]);

  const handleDeleteBreakTime = (breakTime) => {
    let newBreakTimes = [...item.break_time];
    let index = newBreakTimes.findIndex(
      (obj) => obj.start_time === breakTime.start_time && obj.end_time === breakTime.end_time
    );
    if (index !== -1) {
      newBreakTimes.splice(index, 1);
    }
    dispatch(
      HandleClinicalRosterArr({
        value: newBreakTimes,
        name: 'break_time',
        selectedItem: item,
      })
    );
  };

  const customRosterByDay = customRoster?.filter((roster) => getDayOfWeek(roster?.roster_date) === item?.day);

  const handleStartEndDateBreakTime = (e, item) => {
    const { value, name } = e.target;
    if (`${value}:00` <= item?.end_time && `${value}:00` >= item?.start_time) {
      dispatch(
        HandleClinicalCustomRosterArr({
          value: value,
          name: name,
          selectedItem: item,
        })
      );
    } else {
      toast.warning('Please add vaild time');
    }
  };

  const handleDeleteSpecialBreakTime = (breakTime, row) => {
    let newBreakTimes = [...row.break_time];
    let index = newBreakTimes.findIndex(
      (obj) => obj.start_time === breakTime.start_time && obj.end_time === breakTime.end_time
    );
    if (index !== -1) {
      newBreakTimes.splice(index, 1);
    }
    dispatch(
      HandleClinicalCustomRosterArr({
        value: newBreakTimes,
        name: 'break_time',
        selectedItem: row,
      })
    );
  };

  return (
    <React.Fragment>
      <TableRow>
        {/* <TableCell>
          <IconButton aria-label="expand row" size="small" onClick={() => setOpen(!open)}>
            {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          </IconButton>
        </TableCell> */}
        <TableCell>{item?.day}</TableCell>
        <TableCell align="center">
          <CustomSwitch
            value={item?.available_status}
            onChange={() => {
              dispatch(
                HandleClinicalRosterArr({
                  value: !item.available_status,
                  name: 'available_status',
                  selectedItem: item,
                })
              );

              if (singleRoster?.id) {
                let prevValue = '';
                rosterOld &&
                  rosterOld?.roster.length > 0 &&
                  rosterOld?.roster?.map((val) => {
                    if (val.day === item?.day) {
                      prevValue = val?.available_status ? `Present` : 'Absent';
                    }
                  });
                dispatch(
                  handleRosterActivityLogs({
                    check: 'addUpdate',
                    id: `Change Availability For Day ${item?.day}`,
                    newLog: !item.available_status ? `Present` : 'Absent',
                    updatedBy: userData?.name,
                    prevValue,
                  })
                );
              }
            }}
          />
        </TableCell>
        <TableCell align="center">
          <Box display={'flex'} justifyContent={'center'} width={'100%'}>
            {/* {console.log('clinic_timing_id.start_time', item.start_time , clinic_timing_id.start_time)} */}
            <CustomTimeField
              startTime={item.start_time}
              endTime={item.end_time}
              specialCase={clinic_timing_id}
              isSpecialCase={true}
              defaultSelectedTime={item.start_time}
              timeDifference={5}
              item={item}
              name={'start_time'}
              onChange={handleStartEndDate}
            />
          </Box>
        </TableCell>
        <TableCell align="center">
          <Box display={'flex'} justifyContent={'center'} width={'100%'}>
            <CustomTimeField
              startTime={item.start_time}
              endTime={item.end_time}
              defaultSelectedTime={item.end_time}
              specialCase={clinic_timing_id}
              isSpecialCase={true}
              timeDifference={5}
              item={item}
              name={'end_time'}
              isStartTime={item.end_time}
              onChange={handleStartEndDate}
            />
          </Box>
        </TableCell>

        <TableCell align="center">
          <Box display={'flex'} justifyContent={'center'} width={'100%'}>
            <MuiButton
              variant="contained"
              text={t('Add break Time')}
              sx={{ my: 0, textTransform: 'capitalize' }}
              onClick={() => {
                setOpenBreakTimesDialog((o) => {
                  return { ...o, open: true };
                });
                setSelectedItem(item);
                setIsCustom(false);
              }}
            />
          </Box>
        </TableCell>
      </TableRow>

      <MuiModal open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirmDelete}>
        <Typography align="center" fontSize={18}>
          {t('delete_confirmation_msg')}
        </Typography>
      </MuiModal>

      <BreakTimesDialog
        open={openBreakTimesDialog.open}
        index={openBreakTimesDialog.index}
        setOpen={setOpenBreakTimesDialog}
        isConfirm={isConfirmBreakTimes}
        setIsConfirm={setIsConfirmBreakTimes}
        selectedItem={selectedItem}
        isCustom={isCustom}
      />
    </React.Fragment>
  );
};

export default RosterRow;
