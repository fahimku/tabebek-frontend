import { useState } from 'react';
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
import DeleteIcon from '@mui/icons-material/Delete';
import { accountTableStyle } from 'src/features/accounts/styles';
import CustomTimeField from 'src/components/form/CustomTimeField';
import MuiButton from 'src/components/form/MuiButton';
import { useSelector, useDispatch } from 'react-redux';
import { addRosterSpecialBreak, handleRosterActivityLogs, removeRosterSpecialBreak } from '../config/UsersSlice';
import { toast } from 'react-toastify';

export default function SpecialCaseBreakDialog({
  open,
  setOpen,
  startTime,
  endTime,
  handleSubmitBrkModal,
  // breakTimes,
  setBreakTimes,
  // handleAddBreakTime,
  index,
}) {
  const [inputValues, setInputValues] = useState({
    start_time: startTime,
    end_time: endTime,
  });

  // const breakTimes = useSelector((s) => s.UsersSlice?.singleClinicRoster?.custom_roster[index]?.break_time);
  const { singleClinicRoster } = useSelector((s) => s.UsersSlice);
  const { userData } = useSelector((state) => state.AuthSlice);

  const dispatch = useDispatch();
  const breakTimes = singleClinicRoster?.custom_roster[index]?.break_time;
  const handleAddBreakTime = () => {
    let isValid = true;
    for (const element of breakTimes) {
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

    if (isValid) {
      if (inputValues.start_time > inputValues.end_time || inputValues.end_time < inputValues.start_time) {
        toast.warning('Please add vaild time');
        return;
      }

      dispatch(
        addRosterSpecialBreak({
          index,
          break_time: {
            id: '',
            start_time: inputValues.start_time || startTime,
            end_time: inputValues.end_time || endTime,
          },
        })
      );

      if (singleClinicRoster?.id) {
        dispatch(
          handleRosterActivityLogs({
            check: 'addUpdate',
            id: `Break Added At ${singleClinicRoster?.custom_roster && singleClinicRoster?.custom_roster[index]?.roster_date} From ${inputValues.start_time || startTime} To ${inputValues.end_time || endTime}`,
            newLog: ``,
            updatedBy: userData?.name,
            prevValue: '',
          })
        );
      }
    } else {
      // Handle the conflict (e.g., show an error message)
      toast.warning('Please add vaild time');
      return; // Return the unchanged state
    }
  };

  return (
    <MuiDialog
      open={open}
      title="Manage Special Times Breaks"
      close={() =>
        setOpen((o) => {
          return { ...o, open: false };
        })
      }
      handleClick={handleSubmitBrkModal}
      size="md"
      text2={t('save')}
    >
      <Grid container sx={{ my: '1rem' }} columnSpacing={2}>
        <Grid item xs={4}>
          <CustomTimeField
            sx={{ width: '100% !important' }}
            inputFieldProps={{ label: `Break start Time` }}
            endTime={endTime}
            startTime={startTime}
            defaultSelectedTime={startTime}
            timeDifference={5}
            // item={breakTimes[i]}
            name={'start_time'}
            isStartTime={startTime}
            onChange={({ value, name }) => {
              setInputValues((old) => {
                return { ...old, start_time: value };
              });
              // if (`${value}:00` <= selectedItem.end_time && `${value}:00` >= selectedItem.start_time) {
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
            // item={breakTimes[i]}
            name={'end_time'}
            inputFieldProps={{ label: `Break End Time` }}
            isStartTime={startTime}
            onChange={({ value, name }) => {
              setInputValues((old) => {
                return { ...old, end_time: value };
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
          <Box mt={'-1.25rem'} mb={'-1rem'}>
            <MuiButton onClick={handleAddBreakTime} text="Save Breaks" />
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
              {breakTimes &&
                breakTimes?.length > 0 &&
                breakTimes.map((breakTime, i) => (
                  <TableRow hover key={breakTime.id}>
                    <TableCell>{i + 1}</TableCell>
                    <TableCell>{breakTimes[i].start_time}</TableCell>
                    <TableCell>{breakTimes[i].end_time}</TableCell>
                    <TableCell>
                      <IconButton
                        onClick={() => {
                          dispatch(removeRosterSpecialBreak({ index, i }));
                          if (singleClinicRoster?.id) {
                            dispatch(
                              handleRosterActivityLogs({
                                check: 'addUpdate',
                                id: `Break Deleted At ${singleClinicRoster?.custom_roster && singleClinicRoster?.custom_roster[index]?.roster_date} From ${singleClinicRoster?.custom_roster && singleClinicRoster?.custom_roster[index]?.break_time[i].start_time} To ${singleClinicRoster?.custom_roster && singleClinicRoster?.custom_roster[index]?.break_time[i].end_time}`,
                                newLog: ``,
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
                ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </MuiDialog>
  );
}
