import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import TextField from '@mui/material/TextField';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { PickersDay } from '@mui/x-date-pickers/PickersDay';
import MuiButton from '../MuiButton';
import { Box, Chip, Typography, Button } from '@mui/material';
import { toast } from 'react-toastify';
import EditCalendarIcon from '@mui/icons-material/EditCalendar';
import CloseIcon from '@mui/icons-material/Close';

const Calendar = ({ value, setValue, min, max, specialDates, anchorEl, setAnchorEl }) => {
  console.log('value, setValue, min, max, specialDates ');

  const handleClick = (day) => {
    const isDateSelected = specialDates.some(({ roster_date }) => {
      const date = new Date(roster_date);
      return (
        date.getDate() === day.getDate() &&
        date.getMonth() === day.getMonth() &&
        date.getFullYear() === day.getFullYear()
      );
    });

    if (isDateSelected) {
      toast.warning('this date is already added. Please choose another');
      return;
    }

    const index = value.findIndex(({ roster_date }) => {
      const date = new Date(roster_date);
      return (
        date.getDate() === day.getDate() &&
        date.getMonth() === day.getMonth() &&
        date.getFullYear() === day.getFullYear()
      );
    });
    if (index !== -1) {
      setValue((oldArray) => [...oldArray.slice(0, index), ...oldArray.slice(index + 1)]);
    } else {
      setValue((oldArray) => [...oldArray, { roster_date: day.toLocaleDateString('en-US') }]);
    }
  };

  const handleOpen = (event) => {
    if (!Boolean(anchorEl)) {
      setAnchorEl(event.currentTarget);
    } else {
      setAnchorEl(null);
    }
  };

  useEffect(() => {
    setAnchorEl(null);
  }, [specialDates]);

  return (
    <>
      <LocalizationProvider dateAdapter={AdapterDateFns}>
        <Button
          onClick={handleOpen}
          sx={{
            height: '100%',
            width: '100%',
            outline: '1px solid #88888877',
            mt: 2.5,
            mb: 0,
            color: '#888888',
            fontSize: '1rem',
            textTransform: 'none',
            px: '.5rem !important',
          }}
        >
          <Typography variant="p">{Boolean(anchorEl) ? 'Close Picker' : 'Select Dates'} </Typography>
          &nbsp;&nbsp;
          {Boolean(anchorEl) ? <CloseIcon color="error" fontSize="1.5rem" /> : <EditCalendarIcon fontSize="1.5rem" />}
        </Button>
        <DatePicker
          renderInput={(props) => (
            <TextField {...props} variant="standard" sx={{ visibility: 'hidden', width: '100%', height: '1px' }} />
          )}
          open={Boolean(anchorEl)}
          value={value}
          inputFormat="dd-MM-yyyy"
          onChange={() => {}}
          minDate={min}
          maxDate={max}
          anchorEl={anchorEl}
          renderDay={(day, _value, DayComponentProps) => {
            const isSelected =
              !DayComponentProps.outsideCurrentMonth &&
              value.find(({ roster_date }) => {
                const date = new Date(roster_date);
                return (
                  date.getDate() === day.getDate() &&
                  date.getMonth() === day.getMonth() &&
                  date.getFullYear() === day.getFullYear()
                );
              });

            return <PickersDay onClick={() => handleClick(day)} {...DayComponentProps} selected={isSelected} />;
          }}
        />
      </LocalizationProvider>
    </>
  );
};

export default Calendar;
