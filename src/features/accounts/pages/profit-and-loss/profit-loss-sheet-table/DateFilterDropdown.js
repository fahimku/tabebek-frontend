import React, { useState } from 'react';
import { Menu, MenuItem, Button, Box, TextField, Divider } from '@mui/material';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import DatePicker from 'react-datepicker';
import moment from 'moment';
import CheckIcon from '@mui/icons-material/Check';
import { useSelector } from 'react-redux';

const optionGroups = [
  {
    group: 'current',
    options: [
      {
        label: 'This Month',
        getRange: () => [moment().startOf('month'), moment().endOf('month')],
        key: 'this_month',
      },
      {
        label: 'This Quarter',
        getRange: () => [moment().startOf('quarter'), moment().endOf('quarter')],
        key: 'this_quarter',
      },
      {
        label: 'This Financial Year',
        getRange: () => [moment().month(0).date(1), moment().month(11).date(31)],
        key: 'this_financial_year',
      },
    ],
  },
  {
    group: 'past',
    options: [
      {
        label: 'Last Month',
        getRange: () => [
          moment().subtract(1, 'months').startOf('month'),
          moment().subtract(1, 'months').endOf('month'),
        ],
        key: 'last_month',
      },
      {
        label: 'Last Quarter',
        getRange: () => [
          moment().subtract(1, 'quarters').startOf('quarter'),
          moment().subtract(1, 'quarters').endOf('quarter'),
        ],
        key: 'last_quarter',
      },
      {
        label: 'Last Financial Year',
        getRange: () => [
          moment().month(0).date(1).subtract(1, 'years'),
          moment().month(11).date(31).subtract(1, 'years'),
        ],
        key: 'last_financial_year',
      },
    ],
  },
];

const DateFilterDropdown = ({ selectedOption, selectedRange, onRangeChange }) => {
  const { profitLossFilters } = useSelector((state) => state.ProfitAndLossSlice);
  const [anchorEl, setAnchorEl] = useState(null);

  const handleMenuOpen = (event) => setAnchorEl(event.currentTarget);

  const handleSelect = (option) => {
    const [start, end] = option.getRange();
    setAnchorEl(null);
    onRangeChange?.(option.key, {
      start: start.toDate(),
      end: end.toDate(),
    });
  };

  const fLabel = (d1, d2) => {
    let displayLabel = '';
    let filterType = profitLossFilters?.filter_date_date_type;
    const startDate = moment(d1, 'DD-MM-YYYY');
    const endDate = moment(d2, 'DD-MM-YYYY');

    if (startDate.isValid()) {
      if (filterType === 'this_month' || filterType === 'last_month') {
        displayLabel = startDate.format('MMMM YYYY'); // May 2025
      } else if (filterType === 'this_quarter' || filterType === 'last_quarter') {
        const quarter = Math.floor(startDate.month() / 3) + 1;
        displayLabel = `Q${quarter}, ${startDate.year()}`; // Q2, 2025
      } else if (filterType === 'this_financial_year' || filterType === 'last_financial_year') {
        displayLabel = startDate.format('YYYY'); // 2025
      } else if (filterType === 'custom') {
        displayLabel = `From ${startDate.format('DD MMM YYYY')} to ${endDate.format('DD MMM YYYY')}`; // 01 Jan - 31 Jan
      }
    }
    return displayLabel;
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
        {/*  `From ${moment(selectedRange.start).format('DD-MMM-YYYY')} to ${moment(selectedRange.end).format('DD-MMM-YYYY')}` */}
        {selectedRange?.start && selectedRange?.end ? fLabel(selectedRange?.start, selectedRange.end) : 'Select Date'}
      </Button>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
        MenuListProps={{ dense: true }}
        PaperProps={{ sx: { overflow: 'visible' } }}
        sx={{
          '.MuiMenu-list': {
            maxWidth: '20rem',
          },
        }}
      >
        {optionGroups.map((group, groupIndex) => (
          <React.Fragment key={group.group}>
            {group.options.map((option) => {
              const isSelected = selectedOption === option.key;
              return (
                <MenuItem key={option.label} onClick={() => handleSelect(option)}>
                  <Box display="flex" alignItems="center" gap={1}>
                    {isSelected ? <CheckIcon sx={{ fontSize: 14 }} /> : <Box width={14} />}
                    {option?.label}
                  </Box>
                </MenuItem>
              );
            })}
            {groupIndex !== optionGroups.length - 1 && <Divider />}
          </React.Fragment>
        ))}

        <Divider />

        <MenuItem disableRipple>
          <Box display="flex" flexDirection="column" width="100%" gap={1} px={1}>
            <Box display="flex" gap={1}>
              {selectedOption === 'custom' ? <CheckIcon sx={{ fontSize: 14 }} /> : <Box width={14} />}
              <DatePicker
                selected={selectedRange?.start || null}
                onChange={(date) => {
                  onRangeChange('custom', {
                    start: date,
                    end: selectedRange?.end || date,
                  });
                }}
                selectsStart
                startDate={selectedRange?.start}
                endDate={selectedRange?.end}
                dateFormat="dd/MMM/yyyy"
                customInput={<TextField label="From" variant="standard" fullWidth sx={{ fontSize: 14 }} />}
              />

              <DatePicker
                selected={selectedRange?.end || null}
                onChange={(date) => {
                  onRangeChange('custom', {
                    start: selectedRange?.start || date,
                    end: date,
                  });
                }}
                selectsEnd
                startDate={selectedRange?.start}
                endDate={selectedRange?.end}
                minDate={selectedRange?.start}
                dateFormat="dd/MMM/yyyy"
                customInput={<TextField label="To" variant="standard" fullWidth sx={{ fontSize: 14 }} />}
              />
            </Box>
          </Box>
        </MenuItem>
      </Menu>
    </Box>
  );
};

export default DateFilterDropdown;

// import React, { useState } from 'react';
// import { Menu, MenuItem, Button, Box, TextField, Typography, Divider } from '@mui/material';
// import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
// import DatePicker from 'react-datepicker';
// import moment from 'moment';
// import CheckIcon from '@mui/icons-material/Check';

// const options = [
//   {
//     label: 'Today',
//     getRange: () => [moment(), moment()],
//     key: 'today',
//   },
//   {
//     label: 'End of Last Month',
//     getRange: () => [moment().subtract(1, 'months').startOf('month'), moment().subtract(1, 'months').endOf('month')],
//     key: 'month',
//   },
//   {
//     label: 'End of Last Quarter',
//     getRange: () => [
//       moment().subtract(1, 'quarters').startOf('quarter'),
//       moment().subtract(1, 'quarters').endOf('quarter'),
//     ],
//     key: 'quarter',
//   },
//   {
//     label: 'End of Last Financial Year',
//     getRange: () => [moment().month(3).date(1).subtract(1, 'years'), moment().month(2).date(31).subtract(1, 'years')],
//     key: 'year',
//   },
// ];

// const DateFilterDropdown = ({ selectedOption, selectedRange, onRangeChange }) => {
//   const [anchorEl, setAnchorEl] = useState(null);

//   const handleMenuOpen = (event) => {
//     setAnchorEl(event.currentTarget);
//   };

//   const handleSelect = (option) => {
//     const [start, end] = option.getRange();
//     setAnchorEl(null);
//     onRangeChange &&
//       onRangeChange(option.key, {
//         start: start.toDate(),
//         end: end.toDate(),
//       });
//   };

//   const handleManualChange = (date) => {
//     const dateObj = moment(date);
//     onRangeChange &&
//       onRangeChange('custom', {
//         start: dateObj.startOf('day').toDate(),
//         end: dateObj.endOf('day').toDate(),
//       });
//   };

//   return (
//     <Box display="flex" alignItems="center" gap={1}>
//       <Button
//         onClick={handleMenuOpen}
//         variant="outlined"
//         size="small"
//         startIcon={<CalendarTodayIcon />}
//         sx={{
//           width: '100%',
//           height: '2.5rem',
//           textTransform: 'none',
//         }}
//       >
//         {selectedRange?.start && selectedRange?.end
//           ? `As of ${moment(selectedRange.start).format('DD-MMM-YYYY')} to ${moment(selectedRange.end).format('DD-MMM-YYYY')}`
//           : 'Select Date'}
//       </Button>

//       <Menu
//         anchorEl={anchorEl}
//         open={Boolean(anchorEl)}
//         onClose={() => setAnchorEl(null)}
//         MenuListProps={{ dense: true }}
//         PaperProps={{
//           sx: {
//             overflow: 'visible',
//           },
//         }}
//       >
//         {options.map((option) => {
//           const isSelected = selectedOption === option.key;

//           return (
//             <MenuItem key={option.label} onClick={() => handleSelect(option)}>
//               <Box display="flex" alignItems="center" gap={1}>
//                 {isSelected ? <CheckIcon sx={{ fontSize: 14 }} /> : <Box width={14} />}
//                 {option.label}
//               </Box>
//             </MenuItem>
//           );
//         })}
//         <Divider />
//         <MenuItem disableRipple>
//           <Box display="flex" flexDirection="column" width="100%" gap={1} px={1}>
//             <Box display="flex" gap={1}>
//               {selectedOption === 'custom' ? <CheckIcon sx={{ fontSize: 14 }} /> : <Box width={14} />}
//               <DatePicker
//                 selected={selectedRange?.start || null}
//                 onChange={(date) => {
//                   onRangeChange('custom', {
//                     start: date,
//                     end: selectedRange?.end || date,
//                   });
//                 }}
//                 selectsStart
//                 startDate={selectedRange?.start}
//                 endDate={selectedRange?.end}
//                 dateFormat="dd/MMM/yyyy"
//                 customInput={<TextField label="From" variant="standard" fullWidth sx={{ fontSize: 14 }} />}
//               />

//               <DatePicker
//                 selected={selectedRange?.end || null}
//                 onChange={(date) => {
//                   onRangeChange('custom', {
//                     start: selectedRange?.start || date,
//                     end: date,
//                   });
//                 }}
//                 selectsEnd
//                 startDate={selectedRange?.start}
//                 endDate={selectedRange?.end}
//                 minDate={selectedRange?.start}
//                 dateFormat="dd/MMM/yyyy"
//                 customInput={<TextField label="To" variant="standard" fullWidth sx={{ fontSize: 14 }} />}
//               />
//             </Box>
//           </Box>
//         </MenuItem>
//       </Menu>
//     </Box>
//   );
// };

// export default DateFilterDropdown;
