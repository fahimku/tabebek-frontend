import React, { useState } from 'react';
import MuiDialog from 'src/components/form/MuiDialog';
import { t } from 'i18next';
import {
  TextField,
  Typography,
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
  Button,
  Divider,
} from '@mui/material';
import { toast } from 'react-toastify';
import DeleteIcon from '@mui/icons-material/Delete';
import { accountTableStyle } from 'src/features/accounts/styles';
import CustomTimeField from 'src/components/form/CustomTimeField';
import MuiButton from 'src/components/form/MuiButton';

export default function SpecialCaseBreakDialog({
  open,
  setOpen,
  handleSubmitBrkModal,
  breakTimes,
  startTime,
  endTime,
  handleAddBreakTime,
  defaultAllBrkTime,
  setDefaultAllBrkTime,
}) {
  console.log('israil gulzarrdfsfsdfsfsdfs')
  const [inputValues, setInputValues] = useState({
    start_time: startTime,
    end_time: endTime,
  });

  function checkTimeConflict() {
    const parseTime = (timeString) => {
      const [hours, minutes] = timeString.split(':').map(Number);
      const date = new Date();
      date.setHours(hours, minutes, 0, 0);
      return date;
    };

    const newStart = parseTime(inputValues.start_time);
    const newEnd = parseTime(inputValues.end_time);

    for (const slot of defaultAllBrkTime) {
      const start = parseTime(slot.start_time);
      const end = parseTime(slot.end_time);

      if ((newStart >= start && newStart <= end) || (newEnd >= start && newEnd <= end)) {
        return true; // Conflict detected
      }
    }

    return false; // No conflict
  }

  return (
    <MuiDialog
      open={open}
      title="Manage Special Times Breaks"
      close={() => setOpen(false)}
      handleClick={handleSubmitBrkModal}
      size="md"
      text2={t('save')}
    >
      <Grid container sx={{ my: '1rem' }} columnSpacing={2}>
        <Grid item xs={4}>
          <CustomTimeField
            sx={{ width: '100% !important' }}
            endTime={endTime}
            startTime={startTime}
            defaultSelectedTime={startTime}
            timeDifference={5}
            // item={selectedItem}
            name={'start_time'}
            inputFieldProps={{ label: `Break End Time` }}
            isStartTime={startTime}
            onChange={({ value, name }) => {
              setInputValues((old) => {
                return { ...old, start_time: value };
              });
              // console.log('value =', value);
              // if (`${value}:00` <= selectedItem.end_time && `${value}:00` >= selectedItem.start_time) {
              //   console.log(`${value}:00`);
              //   handleUpdateBreakTime(i, name, `${value}:00`);
              // } else {
              //   dispatch(handleRosterBreakBtn(true));
              //   toast.warning('Please add vaild time');
              // }
            }}
          />
        </Grid>
        <Grid item xs={4}>
          <CustomTimeField
            sx={{ width: '100% !important' }}
            endTime={endTime}
            startTime={startTime}
            defaultSelectedTime={endTime}
            timeDifference={5}
            // item={}
            name={'end_time'}
            inputFieldProps={{ label: `Break End Time` }}
            isStartTime={startTime}
            onChange={({ value, name }) => {
              setInputValues((old) => {
                return { ...old, end_time: value };
              });
              // if (`${value}:00` <= selectedItem.end_time && `${value}:00` >= selectedItem.start_time) {

              // } else {
              //   dispatch(handleRosterBreakBtn(true));
              //   toast.warning('Please add vaild time');
              // }
            }}
          />
        </Grid>
        <Grid item xs={4}>
          <Box mt={'-1.25rem'} mb={'-1rem'}>
            <MuiButton
              onClick={() => {
                if (checkTimeConflict()) {
                  toast.warning('Please add vaild time');
                } else {
                  setDefaultAllBrkTime((old) => {
                    return [...old, inputValues];
                  });
                }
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
              {defaultAllBrkTime.length > 0 &&
                defaultAllBrkTime.map((breakTime, i) => (
                  <TableRow hover key={breakTime.id}>
                    <TableCell>{i + 1}</TableCell>
                    <TableCell>{breakTime.start_time}</TableCell>
                    <TableCell>{breakTime.end_time}</TableCell>
                    <TableCell>
                      <IconButton
                        onClick={() => {
                          setDefaultAllBrkTime((old) => {
                            let newArr = Array.from(old);
                            return old.slice(0, i).concat(newArr.slice(i + 1));
                          });
                        }}
                      >
                        <DeleteIcon color="error" />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </MuiDialog>
  );
}