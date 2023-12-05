import React from 'react';
import {
  TextField,
  Typography,
  Grid,
  Box,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Checkbox,
  Button,
} from '@mui/material';

import { toast } from 'react-toastify';

// import MuiModal from '../../../../components/ui/MuiModal';
import MuiDialog from '../../../../components/form/MuiDialog';
import { t } from 'i18next';

import MuiMultiDatePicker from 'src/components/form/MuiMultiSelectDatePicker';
import { useState } from 'react';
import MuiButton from 'src/components/form/MuiButton';
import DeleteIcon from '@mui/icons-material/Delete';
import { useDispatch, useSelector } from 'react-redux';
import { HandleClinicalRoster, removeRosterSpecialDay } from '../config/UsersSlice';
import { useEffect } from 'react';
import CustomTimeField from 'src/components/form/CustomTimeField';
import SpecialCaseBreakDialog from './SpecialCaseBreakDialog';
import SpecialCaseAllBreakDialog from './SpecialCaseAllBreakDialog';
import { accountTableStyle } from 'src/features/accounts/styles';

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

const SpecialCaseDialog = ({
  open,
  setOpen,
  isConfirm,
  setIsConfirm,
  startTime,
  endTime,
  startDate,
  endDate,
  bannedDates,
  setBannedDates,
}) => {
  const [specialDates1, setSpecialDates] = useState([]);
  const [specialDatePicker, setSpecialDatePicker] = useState([]);
  const [selectedStartTime, setSelectedStartTime] = useState(startTime);
  const [selectedEndTime, setSelectedEndTime] = useState(endTime);
  const [timeErr, setTimeErr] = useState({
    eTime: false,
    sTime: false,
  });
  const [breakTimes, setBreakTimes] = useState([]);
  // my added
  const [selectAll, setSelectAll] = useState(false);
  const [selectedRows, setSelectedRows] = useState([]);
  const [specialCaseBreakDialogOpn, setSpecialCaseBreakDialogOpn] = useState({ open: false, index: -1 });
  const [specialCaseAllBreakDialogOpn, setSpecialCaseAllBreakDialogOpn] = useState(false);
  const [isForAll, setIsForAll] = useState(true);
  const [defaultAllBrkTime, setDefaultAllBrkTime] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);

  const dispatch = useDispatch();
  const { singleClinicRoster, RosterClinicTimingList } = useSelector((state) => state.UsersSlice);

  const specialDates = singleClinicRoster.custom_roster;
  // useEffect(() => {
  //   setSelectedEndTime(endDate);
  //   setSelectedStartTime(startTime);
  // }, []);
  // useEffect(() => {
  //   if (isConfirm) {
  //     setIsConfirm(false);
  //     setOpen(false);
  //     const oldCustomRoster = [...singleClinicRoster.custom_roster];

  //     setBannedDates((prev) => [...prev, ...specialDates]);

  //     let custom_roster = specialDates.map((date) => {
  //       return {
  //         roster_date: date
  //           .toLocaleDateString('en-GB', {
  //             day: '2-digit',
  //             month: '2-digit',
  //             year: 'numeric',
  //           })
  //           .replace(/\//g, '-'),
  //         available_status: true,
  //         start_time: `${selectedStartTime}:00`,
  //         end_time: `${selectedEndTime}:00`,
  //         break_time: breakTimes,
  //       };
  //     });
  //     //   console.log(custom_roster);
  //     setSpecialDates([]);
  //     setSelectedStartTime(null);
  //     setSelectedEndTime(null);
  //     setBreakTimes([]);
  //     const newCustomRoster = [...oldCustomRoster, ...custom_roster];
  //     dispatch(HandleClinicalRoster({ name: 'custom_roster', value: newCustomRoster }));
  //   }
  // }, [isConfirm]);

  const handleAddBreakTime = (index) => {
    let newBreakTimes = [...breakTimes];
    if (index >= 0 && index < newBreakTimes?.length) {
      newBreakTimes.splice(index, 1);
    } else {
      newBreakTimes.push({ start_time: startTime, end_time: endTime });
    }
    setBreakTimes(newBreakTimes);
  };

  const handleUpdateBreakTime = (index, name, value) => {
    let newBreakTimes = [...breakTimes];
    newBreakTimes[index][name] = value;
    setBreakTimes(newBreakTimes);
  };

  const handleSubmitModal = () => {
    // START CHECK IF DATE IS DUBLICATED
    const specialDateObjects = specialDates.map((dateString) => new Date(dateString).toISOString());
    const bannedDateObjects = bannedDates.map((dateString) => new Date(dateString).toISOString());

    const isDateDublicated = specialDateObjects.some((date) => bannedDateObjects.includes(date));
    // END CHECK IF DATE IS DUBLICATED

    if (specialDates?.length === 0) {
      toast.warning('Please select at least one date');
    } else if (selectedStartTime === null || selectedEndTime === null) {
      toast.warning('Please select start and end time');
    } else if (isDateDublicated) {
      toast.warning('you can not dublicate days in special timings');
    }
    // else if(){
    //   toast.warning('Please select start and end time');

    // }
    else {
      setIsConfirm(true);
    }
  };

  const handleCheckboxChange = (event, id) => {
    if (id === 'all') {
      setSelectAll(event.target.checked);
      setSelectedRows(event.target.checked ? breaks.map((breakItem) => breakItem.id) : []);
    } else {
      const selected = [...selectedRows];
      const index = selected.indexOf(id);

      if (index === -1) {
        selected.push(id);
      } else {
        selected.splice(index, 1);
      }

      setSelectedRows(selected);
      setSelectAll(selected?.length === breaks?.length);
    }
  };

  return (
    <MuiDialog
      open={open}
      title="Manage Special Times"
      close={() => setOpen(false)}
      handleClick={handleSubmitModal}
      isdelete={setIsConfirm}
      size="md"
      text2={t('save')}
    >
      <Grid container columnSpacing={3} mt={1}>
        <Grid item xs={2.4}>
          <Box sx={{ width: '100%', mt: -2.5, mb: -1 }}>
            <MuiMultiDatePicker
              specialDates={specialDates}
              value={specialDatePicker}
              setValue={setSpecialDatePicker}
              min={startDate}
              max={endDate}
              anchorEl={anchorEl}
              setAnchorEl={setAnchorEl}
            />
          </Box>
        </Grid>
        <Grid item xs={2.5}>
          <CustomTimeField
            sx={{ width: '100%' }}
            inputFieldProps={{
              label: 'Start Time',
              error: timeErr.sTime,
            }}
            startTime={startTime}
            endTime={endTime}
            defaultSelectedTime={startTime}
            timeDifference={5}
            name={'start_time'}
            isStartTime={startTime}
            onChange={({ value }) => {
              const eTime = selectedEndTime === undefined ? endTime.slice(0, -3) : selectedEndTime;

              if (value === eTime || value > eTime) {
                setTimeErr((o) => {
                  return {
                    ...o,
                    sTime: true,
                  };
                });
                return toast.warning('selected start time is invalid!');
              }
              setTimeErr((o) => {
                return {
                  ...o,
                  sTime: false,
                };
              });
              setSelectedStartTime(value);
            }}
          />
        </Grid>
        <Grid item xs={2.5}>
          <CustomTimeField
            sx={{ width: '100%' }}
            startTime={startTime}
            inputFieldProps={{
              label: 'End Time',
              error: timeErr.eTime,
            }}
            endTime={endTime}
            defaultSelectedTime={endTime}
            timeDifference={5}
            name={'end_time'}
            isStartTime={endTime}
            onChange={({ value }) => {
              const sTime = selectedStartTime === undefined ? startTime.slice(0, -3) : selectedStartTime;
              if (value === sTime || value < sTime) {
                setTimeErr((o) => {
                  return {
                    ...o,
                    eTime: true,
                  };
                });
                return toast.warning('selected end time is invalid!');
              }
              setTimeErr((o) => {
                return {
                  ...o,
                  eTime: false,
                };
              });
              setSelectedEndTime(value);
            }}
          />
        </Grid>
        <Grid item xs={2.5}>
          <Box
            display="flex"
            justifyContent="space-around"
            alignItems="center"
            sx={{ marginTop: '-1.2rem', marginBottom: '0' }}
          >
            <MuiButton
              disabled={!specialDatePicker?.length > 0}
              onClick={() => {
                setIsForAll(true);
                setAnchorEl(null);
                setSpecialCaseAllBreakDialogOpn(true);
                handleAddBreakTime();
              }}
              text="Add Break Time"
            />
          </Box>
        </Grid>
        <Grid item xs={2}>
          <Box sx={{ marginTop: '-1.2rem', marginBottom: '0' }}>
            <MuiButton
              disabled={!specialDatePicker?.length > 0}
              onClick={() => {
                let rdxvalues = [];

                const newSpecialDatePicker = specialDatePicker.map((itm, i) => {
                  itm.breaks = defaultAllBrkTime;
                  itm.startTime = selectedStartTime || (startTime && startTime.slice(0, 5));
                  itm.endTime = selectedEndTime || (endTime && endTime.slice(0, 5));
                  rdxvalues.push({
                    roster_date: itm.roster_date,
                    available_status: true,
                    start_time: `${selectedStartTime || (startTime && startTime.slice(0, 5))}:00`,
                    end_time: `${selectedEndTime || (endTime && endTime.slice(0, 5))}:00`,
                    break_time: defaultAllBrkTime,
                  });
                  return itm;
                });

                if (specialDates?.length === 0) {
                  setSpecialDates(newSpecialDatePicker);
                } else {
                  let arr = Array.from(specialDates);
                  setSpecialDates(arr.concat(newSpecialDatePicker));
                }
                dispatch(
                  HandleClinicalRoster({
                    name: 'custom_roster',
                    value: [...singleClinicRoster.custom_roster, ...rdxvalues],
                  })
                );
                setSpecialDatePicker([]);
                setDefaultAllBrkTime([]);
              }}
              text="Save"
            />
          </Box>
        </Grid>
      </Grid>
      {/* <Box display="flex" justifyContent="space-around" alignItems="center" sx={{ mb: 1 }}>
        <Box display="flex" flexDirection="column" alignItems="center">
          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
            Starting Time
          </Typography>
          <TextField
            fullWidth
            type="time"
            focused
            variant="outlined"
            size="small"
            name="start_time"
            sx={tableInputStyle}
            value={selectedStartTime}
            onChange={(e) => {
              const { value } = e.target;
              if (`${value}:00` <= endTime && `${value}:00` >= startTime) {
                setSelectedStartTime(value);
              } else {
                toast.warning('Please add vaild time');
              }
            }}
          />
        </Box>
        <Box display="flex" flexDirection="column" alignItems="center">
          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
            Ending Time
          </Typography>
          <TextField
            fullWidth
            type="time"
            focused
            variant="outlined"
            size="small"
            name="end_time"
            sx={tableInputStyle}
            // value={item.end_time}
            value={selectedEndTime}
            onChange={(e) => {
              const { value } = e.target;
              if (`${value}:00` <= endTime && `${value}:00` >= startTime) {
                setSelectedEndTime(value);
              } else {
                toast.warning('Please add vaild time');
              }
            }}
          />
        </Box>
      </Box> */}
      <Paper sx={accountTableStyle}>
        <TableContainer   size="small">
          <Table stickyHeader aria-label="sticky table">
            <TableHead>
              <TableRow>
                <TableCell>
                  <Checkbox checked={selectAll} onChange={(e) => handleCheckboxChange(e, 'all')} />
                </TableCell>
                <TableCell>Date</TableCell>
                <TableCell>Start Time</TableCell>
                <TableCell>End Time</TableCell>
                <TableCell align="center">Add Break</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {specialDates?.length > 0 &&
                specialDates.map((breakItem, i) => (
                  <TableRow hover key={breakItem.id}>
                    <TableCell>
                      <Checkbox
                        checked={selectedRows.includes(breakItem.id)}
                        onChange={(e) => handleCheckboxChange(e, breakItem.id)}
                      />
                    </TableCell>
                    <TableCell>{breakItem.roster_date}</TableCell>
                    <TableCell>{breakItem.start_time}</TableCell>
                    <TableCell>{breakItem.end_time}</TableCell>
                    <TableCell>
                      <Box
                        display="flex"
                        justifyContent="space-around"
                        alignItems="center"
                        sx={{ marginTop: '-1.5rem', marginBottom: '-1rem' }}
                      >
                        <MuiButton
                          onClick={() => {
                            setSpecialCaseBreakDialogOpn((o) => {
                              return {
                                index: i,
                                open: true,
                                startTime: breakItem.start_time,
                                endTime: breakItem.end_time,
                              };
                            });
                            // handleAddBreakTime(i);
                          }}
                          text="Add Break Time"
                        />
                      </Box>
                    </TableCell>
                    <TableCell>
                      <DeleteIcon
                        color="error"
                        onClick={() => {
                          dispatch(removeRosterSpecialDay(i));
                        }}
                      />
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
      {/* old code is start here */}
      {/* {breakTimes.length > 0 &&
        breakTimes.map((b, i) => {
          return (
            <Box display="flex" justifyContent="space-around" alignItems="center" sx={{ mb: 1 }}>
              <IconButton onClick={() => handleAddBreakTime(i)}>
                <DeleteIcon color="error" />
              </IconButton>
              <Box display="flex" flexDirection="column" alignItems="center">
                <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                  Break Starting Time ({i + 1})
                </Typography>
                <TextField
                  fullWidth
                  type="time"
                  focused
                  variant="outlined"
                  size="small"
                  name="start_time"
                  sx={tableInputStyle}
                  value={breakTimes[i].start_time}
                  onChange={(e) => {
                    const { value, name } = e.target;
                    if (`${value}:00` <= endTime && `${value}:00` >= startTime) {
                      handleUpdateBreakTime(i, name, `${value}:00`);
                    } else {
                      toast.warning('Please add vaild time');
                    }
                  }}
                />
              </Box>
              <Box display="flex" flexDirection="column" alignItems="center">
                <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                  Break Ending Time ({i + 1})
                </Typography>
                <TextField
                  fullWidth
                  type="time"
                  focused
                  variant="outlined"
                  size="small"
                  name="end_time"
                  sx={tableInputStyle}
                  value={breakTimes[i].end_time}
                  onChange={(e) => {
                    const { value, name } = e.target;
                    if (`${value}:00` <= endTime && `${value}:00` >= startTime) {
                      handleUpdateBreakTime(i, name, `${value}:00`);
                    } else {
                      toast.warning('Please add vaild time');
                    }
                  }}
                />
              </Box>
            </Box>
          );
        })} */}
      {/* <Box display="flex" justifyContent="space-around" alignItems="center" sx={{ mb: 1 }}>
        <MuiButton onClick={handleAddBreakTime} text="Add Break Time" />
      </Box> */}
      {/* old code is end here */}

      <SpecialCaseAllBreakDialog
        open={specialCaseAllBreakDialogOpn}
        setOpen={setSpecialCaseAllBreakDialogOpn}
        breakTimes={breakTimes}
        defaultAllBrkTime={defaultAllBrkTime}
        setDefaultAllBrkTime={setDefaultAllBrkTime}
        me={handleAddBreakTime}
        isForAll={isForAll}
        endTime={selectedEndTime ? selectedEndTime : endTime}
        startTime={selectedStartTime ? selectedStartTime : startTime}
        handleSubmitBrkModal={() => {
          console.log('israil');
        }}
      />

      <SpecialCaseBreakDialog
        open={specialCaseBreakDialogOpn?.open}
        index={specialCaseBreakDialogOpn?.index}
        setOpen={setSpecialCaseBreakDialogOpn}
        breakTimes={
          specialCaseBreakDialogOpn?.index !== -1 &&
          specialDates?.length > 0 &&
          specialDates[Number(specialCaseBreakDialogOpn.index)].breaks
        }
        setBreakTimes={setBreakTimes}
        handleAddBreakTime={handleAddBreakTime}
        isForAll={isForAll}
        endTime={specialCaseBreakDialogOpn.endTime}
        startTime={specialCaseBreakDialogOpn.startTime}
        // endTime={selectedEndTime}
        // startTime={selectedStartTime}
        handleSubmitBrkModal={() => {
          console.log('israil');
        }}
      />
    </MuiDialog>
  );
};
export default SpecialCaseDialog;
