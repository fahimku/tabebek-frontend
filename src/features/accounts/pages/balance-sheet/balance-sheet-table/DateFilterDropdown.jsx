import React, { useState } from 'react';
import { Menu, MenuItem, Button, Box, TextField } from '@mui/material';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import moment from 'moment';
import CheckIcon from '@mui/icons-material/Check';
import { ThemedDatePicker } from 'src/services/shared/sharedStyle';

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
        PaperProps={{
          sx: {
            overflow: 'visible', // allows date picker popper to show fully
          },
        }}
      >
        {options.map((option) => {
          const isSelected =
            (option.label === 'Today' && selectedOption === 'today') ||
            (option.label === 'End of Last Month' && selectedOption === 'month') ||
            (option.label === 'End of Last Quarter' && selectedOption === 'quarter') ||
            (option.label === 'End of Last Financial Year' && selectedOption === 'year');

          return (
            <MenuItem key={option.label} onClick={() => handleSelect(option)}>
              <Box display="flex" alignItems="center" gap={1}>
                {isSelected ? <CheckIcon sx={{ fontSize: 14 }} /> : <Box width={14} />}
                {option.label}
              </Box>
            </MenuItem>
          );
        })}

        <MenuItem divider disabled>
          As of
        </MenuItem>

        {/* ✅ Custom Date with tick if selectedOption === 'Custom' */}
        <MenuItem disableRipple>
          <Box display="flex" alignItems="center" gap={1} width="100%">
            {selectedOption === 'Custom' ? <CheckIcon sx={{ fontSize: 14 }} /> : <Box width={14} />}{' '}
            <ThemedDatePicker
              selected={new Date(selectedDate)}
              onChange={handleManualChange}
              selectsStart
              peekNextMonth
              showMonthDropdown
              showYearDropdown
              dropdownMode="select"
              todayButton="Today"
              dateFormat="dd/MMM/yyyy"
              customInput={
                <TextField
                  label=""
                  fullWidth
                  variant="standard"
                  value={moment(selectedDate).format('DD/MMM/YYYY')}
                  sx={{ fontSize: 14 }}
                />
              }
            />
          </Box>
        </MenuItem>
      </Menu>
    </Box>
  );
};

export default DateFilterDropdown;
