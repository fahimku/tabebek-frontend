import * as React from 'react';
import moment from 'moment-hijri';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';

const PatientHijriCalendar = () => {
  return (
    <>
      <LocalizationProvider dateAdapter={AdapterDateFns}>
        <DateTimePicker
          label="Date Picker"
        //   defaultValue={moment(new Date(2022, 1, 1))}
          // moment-hijri support dates bewteen 1356-01-01 and 1499-12-29 H (1937-03-14 and 2076-11-26)
        //   minDate={moment(new Date(1938, 0, 1))}
        //   maxDate={moment(new Date(2075, 11, 31))}
        />
      </LocalizationProvider>
    </>
  );
};

export default PatientHijriCalendar;
