import React, { useState } from 'react';
import { TextField } from '@mui/material';
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';

function MyDatePicker() {
  const [selectedDate, setSelectedDate] = useState(null);
  const [openDatePicker, setOpenDatePicker] = useState(false);

  const handleDateChange = (date) => {
    setSelectedDate(date);
  };

  const handleInputClick = () => {
    setOpenDatePicker(true);
  };

  return (
    <>
      <LocalizationProvider dateAdapter={AdapterDateFns}>
        <DatePicker
          label="Date"
          inputFormat={'dd-MM-yyyy'}
          open={openDatePicker}
          onClose={() => setOpenDatePicker(false)}
          value={selectedDate}
          onChange={(newValue) => {
            handleDateChange(newValue);
          }}
          sx={{
            '& .css-7w1q46-MuiSvgIcon-root': {
              transform: 'scaleX(-1) !important',
            },
          }}
          renderInput={(params) => (
            <TextField fullWidth size="small" onClick={(e) => handleInputClick(e.target.value)} focused {...params} />
          )}
        />
      </LocalizationProvider>
    </>
  );
}

export default MyDatePicker;
