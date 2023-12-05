import React from 'react';
import { useDispatch } from 'react-redux';
import { HandleClinicalRosterArr, HandleClinicalRoster, HandleClinicalCustomRosterArr } from '../config/UsersSlice';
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
import { iconStyle, tableCellIcons } from '../../../comapny-profile/profile.style';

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
}) => {
  const dispatch = useDispatch();

  const [open, setOpen] = useState(false);
  const [isConfirmDelete, setIsConfirmDelete] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [customRosterRow, setCustomRosterRow] = useState({});

  const [openBreakTimesDialog, setOpenBreakTimesDialog] = useState({ open: false, index: index });
  const [isConfirmBreakTimes, setIsConfirmBreakTimes] = useState(false);

  const [selectedItem, setSelectedItem] = useState(item);
  const [isCustom, setIsCustom] = useState(false);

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
            onChange={() =>
              dispatch(
                HandleClinicalRosterArr({
                  value: !item.available_status,
                  name: 'available_status',
                  selectedItem: item,
                })
              )
            }
          />
        </TableCell>
        <TableCell align="center">
          <Box display={'flex'} justifyContent={'center'} width={'100%'}>
            <CustomTimeField
              startTime={item.start_time}
              endTime={item.end_time}
              defaultSelectedTime={item.start_time}
              timeDifference={5}
              item={item}
              name={'start_time'}
              onChange={handleStartEndDate}
            />
          </Box>
        </TableCell>
        <TableCell align="center">
          {/* <TextField
            fullWidth
            type="time"
            focused
            variant="outlined"
            size="small"
            name="end_time"
            sx={tableInputStyle}
            value={item.end_time}
            onChange={(e) => handleStartEndDate(e, item)}
          /> */}
          <Box display={'flex'} justifyContent={'center'} width={'100%'}>
            <CustomTimeField
              startTime={item.start_time}
              endTime={item.end_time}
              defaultSelectedTime={item.end_time}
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
            {/* {item.break_time.map((b) => (
              <Chip
                label={`${convertTo12HourFormat(b.start_time)} - ${convertTo12HourFormat(b.end_time)}`}
                onDelete={() => handleDeleteBreakTime(b)}
              />
            ))} */}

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
        {/* <TableCell>
          <MuiMultiSelect
            list={assistanceList || []}
            label={t('assistant_one')}
            multiple={true}
            isOptionEqualToValue={(option, value) => option.value === value.value}
            getOptionLabel={(option) => option?.name || ''}
            // value={business_unit_id || item?.assistance[0]}
            defaultValue={item?.first_shift_assistant || []}
            onOpen={() => handleAssistance(item, 'shift1')}
            handleChange={(value) => {
              value?.map((assValue) => {
                if (assValue?.status === false) {
                  toast.success(assValue.message);
                }
              });
              dispatch(
                HandleClinicalRosterArr({
                  value: value,
                  name: 'first_shift_assistant',
                  selectedItem: item,
                })
              );
            }}
          />
        </TableCell> */}
        {/* {appointmentBreak ? (
          <TableCell>
            <MuiMultiSelect
              list={assistanceList || []}
              label={t('assistant_two')}
              multiple={true}
              isOptionEqualToValue={(option, value) => option.value === value.value}
              getOptionLabel={(option) => option?.name || ''}
              // value={business_unit_id || item?.assistance[0]}
              defaultValue={item?.sec_shift_assistant || []}
              onOpen={() => handleAssistance(item, 'shift2')}
              handleChange={(value) => {
                value?.map((assValue) => {
                  if (assValue?.status === false) {
                    toast.success(assValue.message);
                  }
                });
                dispatch(
                  HandleClinicalRosterArr({
                    value: value,
                    name: 'sec_shift_assistant',
                    selectedItem: item,
                  })
                );
              }}
            />
          </TableCell>
        ) : (
          ''
        )} */}
        {/* <TableCell>
          <MuiMultiSelect
            list={userRoomList || []}
            label={t('room_one')}
            isOptionEqualToValue={(option, value) => option.value === value.value}
            getOptionLabel={(option) => option?.title || ''}
            // value={item?.room || [item?.custom_days[0]]}
            defaultValue={item?.room || {}}
            handleChange={(value) =>
              dispatch(
                HandleClinicalRosterArr({
                  value: value,
                  name: 'first_shift_room',
                  selectedItem: item,
                })
              )
            }
          />
        </TableCell> */}
        {/* {appointmentBreak ? (
          <TableCell>
            <MuiMultiSelect
              list={userRoomList || []}
              label={t('room_two')}
              isOptionEqualToValue={(option, value) => option.value === value.value}
              getOptionLabel={(option) => option?.title || ''}
              // value={item?.room || [item?.custom_days[0]]}
              defaultValue={item?.room || {}}
              handleChange={(value) =>
                dispatch(
                  HandleClinicalRosterArr({
                    value: value,
                    name: 'sec_shift_room',
                    selectedItem: item,
                  })
                )
              }
            />
          </TableCell>
        ) : (
          ''
        )} */}
      </TableRow>
      <TableRow>
        <TableCell
          style={{ paddingBottom: 0, paddingTop: 0, height: open ? 35 : 0 }}
          colSpan={appointmentBreak ? 8 : 11}
        >
          <Collapse in={open} timeout="auto" unmountOnExit>
            {customRosterByDay.length === 0 ? (
              <Typography variant="h6" gutterBottom align="center" component="div">
                No Special Times
              </Typography>
            ) : (
              <Box sx={{ my: 1 }}>
                <Typography variant="h6" gutterBottom component="div">
                  Special Times
                </Typography>
                <Table size="small" aria-label="purchases">
                  <TableHead>
                    <TableRow>
                      <TableCell>Date</TableCell>
                      <TableCell>Available</TableCell>
                      <TableCell>Avail Start Time</TableCell>
                      <TableCell>Avail End Time</TableCell>
                      <TableCell>Break Times</TableCell>
                      <TableCell align="center">Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {customRosterByDay?.map((customRow) => (
                      <TableRow key={customRow.roster_date}>
                        <TableCell>{customRow.roster_date}</TableCell>

                        <TableCell align="center">
                          <Button
                            variant="contained"
                            sx={{
                              fontSize: '12px',
                              height: '2.4rem',
                              width: '7rem',
                              cursor: 'pointer',
                              backgroundColor: customRow?.available_status ? '' : '#FF706F',
                            }}
                            onClick={() =>
                              dispatch(
                                HandleClinicalCustomRosterArr({
                                  value: !customRow.available_status,
                                  name: 'available_status',
                                  selectedItem: customRow,
                                })
                              )
                            }
                          >
                            {customRow?.available_status ? t('available') : t('not_available')}
                          </Button>
                        </TableCell>

                        <TableCell align="center">
                          <TextField
                            fullWidth
                            type="time"
                            focused
                            variant="outlined"
                            size="small"
                            name="start_time"
                            sx={tableInputStyle}
                            value={customRow.start_time}
                            onChange={(e) => handleStartEndDateBreakTime(e, customRow)}
                          />
                        </TableCell>

                        <TableCell align="center">
                          <TextField
                            fullWidth
                            type="time"
                            focused
                            variant="outlined"
                            size="small"
                            name="end_time"
                            sx={tableInputStyle}
                            value={customRow.end_time}
                            onChange={(e) => handleStartEndDateBreakTime(e, customRow)}
                          />
                        </TableCell>

                        <TableCell>
                          <Box sx={{ gap: 0.5, display: 'flex', flexWrap: 'wrap' }}>
                            {customRow.break_time.map((b) => (
                              <Chip
                                label={`${convertTo12HourFormat(b.start_time)} - ${convertTo12HourFormat(b.end_time)}`}
                                onDelete={() => handleDeleteSpecialBreakTime(b, customRow)}
                              />
                            ))}
                            <MuiButton
                              variant="contained"
                              text={t('add_break_time')}
                              sx={{ my: 0, textTransform: 'capitalize' }}
                              onClick={() => {
                                setOpenBreakTimesDialog((o) => {
                                  return { ...o, open: true };
                                });
                                setSelectedItem(customRow);
                                setIsCustom(true);
                              }}
                            />
                          </Box>
                        </TableCell>
                        <TableCell sx={tableCellIcons}>
                          {/* <BorderColorIcon sx={iconStyle} onClick={() => handleUpdateRosterView(item?.id)} /> */}
                          <DeleteIcon
                            sx={iconStyle}
                            onClick={() => {
                              setCustomRosterRow(customRow);
                              setOpenDelete(true);
                            }}
                          />
                        </TableCell>

                        {/* <TableCell component="th" scope="row">
                        {historyRow.date}
                      </TableCell>
                      <TableCell>{historyRow.customerId}</TableCell>
                      <TableCell align="right">{historyRow.amount}</TableCell>
                      <TableCell align="right">{Math.round(historyRow.amount * row.price * 100) / 100}</TableCell> */}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Box>
            )}
          </Collapse>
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
