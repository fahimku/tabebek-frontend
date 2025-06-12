import React, { useState } from 'react';
import { Menu, MenuItem, Button, Box } from '@mui/material';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import DatePicker from 'react-datepicker';
import moment from 'moment';
import 'react-datepicker/dist/react-datepicker.css';

const options = [
  { label: 'Today', getDate: () => moment() },
  { label: 'End of Last Month', getDate: () => moment().subtract(1, 'months').endOf('month') },
  { label: 'End of Last Quarter', getDate: () => moment().subtract(1, 'quarters').endOf('quarter') },
  { label: 'End of Last Financial Year', getDate: () => moment().month(2).date(31).subtract(1, 'years') }, // Mar 31 last year
];

const DateFilterDropdown = ({ selectedDate, selectedOption, onDateChange }) => {
  const [anchorEl, setAnchorEl] = useState(null);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleSelect = (option) => {
    const date = option.getDate().toDate();
    setAnchorEl(null);
    var str = '';
    if (option.label === 'Today') str = 'today';
    else if (option.label === 'End of Last Month') str = 'month';
    else if (option.label === 'End of Last Quarter') str = 'quarter';
    else if (option.label === 'End of Last Financial Year') str = 'year';
    onDateChange && onDateChange(date, str);
  };

  const handleManualChange = (date) => {
    onDateChange && onDateChange(date, 'Custom');
  };

  return (
    <Box display="flex" alignItems="center" gap={1}>
      <Button
        onClick={handleMenuOpen}
        variant="outlined"
        size="small"
        startIcon={<CalendarTodayIcon />}
        sx={{
          width: '100%',
          height: '2.5rem',
          textTransform: 'none',
        }}
      >
        As of {moment(selectedDate).format('DD-MMM-YYYY')}
      </Button>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
        MenuListProps={{ dense: true }}
      >
        {options.map((option) => (
          <MenuItem key={option.label} onClick={() => handleSelect(option)}>
            {option.label}
          </MenuItem>
        ))}
        <MenuItem divider disabled>
          As of
        </MenuItem>
        {/* <MenuItem disableRipple>
          <DatePicker
            selected={new Date(selectedDate)}
            onChange={handleManualChange}
            dateFormat="dd/MMM/yyyy"
            placeholderText="Select a date"
            withPortal // ✅ render calendar outside the Menu
            // customInput={
            //   <TextField
            //     variant="standard"
            //     size="small"
            //     fullWidth
            //     sx={{ minWidth: 150 }}
            //   />
            // }
          />
        </MenuItem> */}

        <MenuItem disableRipple>
          <DatePicker
            selected={new Date(selectedDate)}
            onChange={handleManualChange}
            dateFormat="dd/MMM/yyyy"
            customInput={
              <Button variant="text" size="small">
                {moment(selectedDate).format('DD-MMM-YYYY')}
              </Button>
            }
            inline
          />
        </MenuItem>
      </Menu>
    </Box>
  );
};

export default DateFilterDropdown;

// import React, { useState } from 'react';
// import { LocalizationProvider } from '@mui/x-date-pickers';
// import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
// import { Menu, MenuItem, Button, TextField, ListItemText } from '@mui/material';
// import { DatePicker } from '@mui/x-date-pickers/DatePicker';
// import { CalendarToday } from '@mui/icons-material';
// import dayjs from 'dayjs';

// const presets = [
//   { label: 'Today', value: dayjs() },
//   { label: 'End of Last Month', value: dayjs().subtract(1, 'month').endOf('month') },
//   { label: 'End of Last Quarter', value: dayjs().subtract(1, 'quarter').endOf('quarter') },
//   { label: 'End of Last Financial Year', value: dayjs().month(2).date(31).subtract(1, 'year') },
// ];

// const DateRangeFilterDropdown = ({ label = 'As of', onDateChange, defaultValue }) => {
//   const [anchorEl, setAnchorEl] = useState(null);
//   const [selectedDate, setSelectedDate] = useState(defaultValue || dayjs());
//   console.log({ selectedDate });

//   const handleOpen = (event) => {
//     setAnchorEl(event.currentTarget);
//   };

//   const handleClose = () => setAnchorEl(null);

//   const handlePresetClick = (date) => {
//     setSelectedDate(date);
//     onDateChange?.(date);
//     handleClose();
//   };

//   const handleManualChange = (newValue) => {
//     if (newValue) {
//       setSelectedDate(newValue);
//       onDateChange?.(newValue);
//     }
//   };

//   return (
//     <>
//       <LocalizationProvider dateAdapter={AdapterDayjs}>
//         <Button variant="outlined" size="small" onClick={handleOpen} startIcon={<CalendarToday />}>
//           {label}: {selectedDate.format('DD-MMM-YYYY')}
//         </Button>

//         <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose}>
//           {presets.map((preset) => (
//             <MenuItem key={preset.label} onClick={() => handlePresetClick(preset.value)}>
//               <ListItemText primary={preset.label} />
//             </MenuItem>
//           ))}
//           <MenuItem disableRipple>
//             <DatePicker
//               label="Pick a date"
//               value={selectedDate}
//               onChange={handleManualChange}
//               inputFormat="DD-MMM-YYYY"
//               renderInput={(params) => <TextField {...params} variant="standard" size="small" />}
//             />
//           </MenuItem>
//         </Menu>
//       </LocalizationProvider>
//     </>
//   );
// };

// export default DateRangeFilterDropdown;
