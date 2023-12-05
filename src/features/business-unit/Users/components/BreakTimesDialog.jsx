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

  const [inputValues, setInputValues] = useState({
    start_time: selectedItem.start_time,
    end_time: selectedItem.end_time,
  });

  const dispatch = useDispatch();

  const handleAddBreakTime = () => {
    let isValid = true;

    if (breakTimes.break_time.length > 0) {
      const brks = breakTimes?.break_time.length > 0 && breakTimes?.break_time;
      for (const element of brks) {
        // Check if the new break time overlaps with existing break times
        if (
          (inputValues.start_time >= element.start_time && inputValues.start_time <= element.end_time) ||
          (inputValues.end_time >= element.start_time && inputValues.end_time <= element.end_time) ||
          (inputValues.start_time <= element.start_time && inputValues.end_time >= element.end_time)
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

    if (inputValues.start_time > inputValues.end_time || inputValues.end_time < inputValues.start_time) {
      return toast.warning('Please add vaild time');
    }

    dispatch(
      addRosterBreak({
        data: { id: '', start_time: inputValues.start_time, end_time: inputValues.end_time },
        index,
      })
    );
  };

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
        <TableContainer   size="small">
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
                      <TableCell>{start_time}</TableCell>
                      <TableCell>{end_time}</TableCell>
                      <TableCell>
                        <IconButton
                          onClick={() => {
                            dispatch(removeRosterBreak({ day: selectedItem.day, index: i }));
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
