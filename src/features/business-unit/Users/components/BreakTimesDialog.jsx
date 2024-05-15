import React from 'react';
import {
  Box,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Grid,
} from '@mui/material';
import moment from 'moment';

import { toast } from 'react-toastify';

import MuiDialog from 'src/components/form/MuiDialog';
import { t } from 'i18next';

import { useState } from 'react';
import MuiButton from 'src/components/form/MuiButton';
import DeleteIcon from '@mui/icons-material/Delete';
import { useDispatch, useSelector } from 'react-redux';
import {
  HandleClinicalCustomRosterArr,
  addRosterBreak,
  handleRosterActivityLogs,
  handleRosterBreakBtn,
  removeRosterBreak,
} from '../config/UsersSlice';

import CustomTimeField from 'src/components/form/CustomTimeField';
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

const BreakTimesDialog = ({ open, setOpen, isConfirm, setIsConfirm, selectedItem, isCustom, index }) => {
  const breakTimes = useSelector((s) => s.UsersSlice.singleClinicRoster.roster[index]);
  const { singleRoster, rosterOld, singleClinicRoster } = useSelector((s) => s.UsersSlice);

  const { userData } = useSelector((state) => state.AuthSlice);

  const [inputValues, setInputValues] = useState({
    // start_time: selectedItem.start_time,
    // end_time: selectedItem.end_time,
    start_time: null,
    end_time: null,
  });

  const dispatch = useDispatch();

  const handleAddBreakTime = () => {
    let isValid = true;

    const inputStartTime = inputValues.start_time || selectedItem.start_time;
    const inputEndTime = inputValues.end_time || selectedItem.end_time;

    if (breakTimes.break_time.length > 0) {
      const brks = breakTimes?.break_time.length > 0 && breakTimes?.break_time;
      for (const element of brks) {
        // Check if the new break time overlaps with existing break times
        if (
          (inputStartTime >= element.start_time && inputStartTime <= element.end_time) ||
          (inputEndTime >= element.start_time && inputEndTime <= element.end_time) ||
          (inputStartTime <= element.start_time && inputEndTime >= element.end_time)
        ) {
          isValid = false;
          break; // Exit the loop early if a conflict is found
        }
      }
    }

    // Update the state only if there are no conflicts
    if (!isValid) {
      return toast.warning('Please add vaild time');
    }

    if (inputStartTime > inputEndTime || inputEndTime < inputStartTime) {
      return toast.warning('Please add vaild time');
    }

    dispatch(
      addRosterBreak({
        data: { id: '', start_time: inputStartTime, end_time: inputEndTime },
        index,
      })
    );

    if (singleRoster?.id) {
      // let prevValue = '';
      // rosterOld &&
      //   rosterOld?.roster.length > 0 &&
      //   rosterOld?.roster?.map((val) => {
      //     if (val.day === selectedItem?.day) {
      //       const newBrkArr = val?.break_time.map((brk) => {
      //         return 'From ' + brk.start_time + ' To ' + brk.end_time + ' ';
      //       });

      //       prevValue = newBrkArr.toString();
      //     }
      //   });

      // let newValue =
      //   selectedItem &&
      //   selectedItem?.break_time.length > 0 &&
      //   selectedItem?.break_time
      //     ?.map((brk) => {
      //       const start = selectedItem?.break_time[selectedItem?.break_time.length - 1]
      //         ? inputStartTime
      //         : brk.start_time;

      //       const end = selectedItem?.break_time[selectedItem?.break_time.length - 1] ? inputEndTime : brk.end_time;

      //       return 'From ' + start + ' To ' + end + ' ';
      //     })
      //     .toString();

      dispatch(
        handleRosterActivityLogs({
          check: 'addUpdate',
          id: `Break Added For Day ${selectedItem.day}`,
          newLog: 'From ' + inputStartTime + ' To ' + inputEndTime + ' ',
          updatedBy: userData?.name,
          prevValue: '',
        })
      );
    }
  };
  // console.log('selectedItem.start_time', selectedItem,open);
  return (
    <MuiDialog
      title={'Break Times'}
      open={open}
      close={() => {
        setOpen((o) => {
          return { ...o, open: false };
        });
      }}
      isdelete={setIsConfirm}
      text2={t('save')}
      size="md"
    >
      <Grid container sx={{ my: '1rem' }} columnSpacing={2}>
        <Grid item xs={4}>
          <CustomTimeField
            sx={{ width: '100% !important' }}
            inputFieldProps={{ label: `Break start Time` }}
            endTime={selectedItem.end_time}
            startTime={selectedItem.start_time}
            defaultSelectedTime={selectedItem.start_time}
            timeDifference={5}
            item={selectedItem}
            name={'start_time'}
            isStartTime={selectedItem.end_time}
            onChange={({ value, name }) => {
              setInputValues((old) => {
                return { ...old, start_time: value };
              });
            }}
          />
        </Grid>
        <Grid item xs={4}>
          <CustomTimeField
            sx={{ width: '100% !important' }}
            endTime={selectedItem.end_time}
            startTime={selectedItem.start_time}
            defaultSelectedTime={selectedItem.end_time}
            timeDifference={5}
            item={selectedItem}
            name={'end_time'}
            inputFieldProps={{ label: `Break End Time` }}
            isStartTime={selectedItem.start_time}
            onChange={({ value, name }) => {
              setInputValues((old) => {
                return { ...old, end_time: value };
              });
            }}
          />
        </Grid>
        <Grid item xs={4}>
          <Box mt={'-1.25rem'} mb={'-1rem'}>
            <MuiButton
              onClick={() => {
                handleAddBreakTime();
              }}
              text="Save Breaks"
            />
          </Box>
        </Grid>
      </Grid>

      <Paper sx={accountTableStyle}>
        <TableContainer size="small">
          <Table stickyHeader aria-label="sticky table">
            <TableHead>
              <TableRow>
                <TableCell style={{ fontWeight: 'bold' }}>No</TableCell>
                <TableCell style={{ fontWeight: 'bold' }}>Start Break Time</TableCell>
                <TableCell style={{ fontWeight: 'bold' }}>End Break Time</TableCell>
                <TableCell style={{ fontWeight: 'bold' }}>Delete Break</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {breakTimes?.break_time &&
                breakTimes?.break_time.length > 0 &&
                breakTimes?.break_time.map(({ end_time, start_time, id }, i) => {
                  return (
                    <TableRow hover key={i}>
                      <TableCell>{i + 1}</TableCell>
                      <TableCell>{moment(start_time, 'HH:mm:ss').format('HH:mm')}</TableCell>
                      <TableCell>{moment(end_time, 'HH:mm:ss').format('HH:mm')}</TableCell>
                      <TableCell>
                        <IconButton
                          onClick={() => {
                            dispatch(removeRosterBreak({ day: selectedItem.day, index: i }));

                            if (singleRoster?.id) {
                              // let prevValue = '';
                              // rosterOld &&
                              //   rosterOld?.roster.length > 0 &&
                              //   rosterOld?.roster?.map((val) => {
                              //     if (val.day === selectedItem?.day) {
                              //       const newBrkArr = val?.break_time.map((brk) => {
                              //         return 'From ' + brk.start_time + ' To ' + brk.end_time + ' ';
                              //       });

                              //       prevValue = newBrkArr.toString();
                              //     }
                              //   });

                              // let newValue =
                              //   singleClinicRoster?.roster[index] &&
                              //   singleClinicRoster?.roster[index]?.break_time.length > 0 &&
                              //   singleClinicRoster?.roster[index]?.break_time
                              //     ?.map((brk, j) => {
                              //       return j === i ? '' : 'From ' + brk.start_time + ' To ' + brk.end_time + ' ';
                              //     })
                              //     .toString();

                              dispatch(
                                handleRosterActivityLogs({
                                  check: 'addUpdate',
                                  id: `Break Removed For Day ${selectedItem.day} ${singleClinicRoster?.roster[index]?.break_time[i]?.start_time} - ${singleClinicRoster?.roster[index]?.break_time[i]?.end_time}`,
                                  newLog: '',
                                  updatedBy: userData?.name,
                                  prevValue: '',
                                })
                              );
                            }
                          }}
                        >
                          <DeleteIcon color="error" />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  );
                })}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </MuiDialog>
  );
};

export default BreakTimesDialog;
