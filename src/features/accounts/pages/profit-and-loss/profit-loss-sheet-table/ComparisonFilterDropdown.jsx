import React, { useEffect, useState } from 'react';
import { Box, Button, Menu, MenuItem, TextField, Typography, Divider } from '@mui/material';
import BarChartIcon from '@mui/icons-material/BarChart';
import moment from 'moment';
import CheckIcon from '@mui/icons-material/Check';
import DatePicker from 'react-datepicker';

const options = [
  { label: 'No Comparison', value: 'none' },
  { label: 'Previous Period', value: 'previous' },
  { label: 'Same Period Last Year', value: 'lastYear' },
];

const ComparisonFilterDropdown = ({ compObj, selectedRange, onChange }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [selected, setSelected] = useState(compObj?.comparison);
  // const [value, setValue] = useState(compObj?.amount);
  const [values, setValues] = useState({
    previous: compObj?.comparison === 'previous' ? compObj.amount : 0,
    lastYear: compObj?.comparison === 'lastYear' ? compObj.amount : 0,
  });

  useEffect(() => {
    setValues({
      previous: compObj?.comparison === 'previous' ? compObj.amount : 0,
      lastYear: compObj?.comparison === 'lastYear' ? compObj.amount : 0,
    });
  }, [compObj?.comparison]);

  const handleOpen = (e) => setAnchorEl(e.currentTarget);
  const handleClose = () => setAnchorEl(null);

  const handleSelect = (val) => {
    setSelected(val); // only trigger if value changed
    if (val !== compObj?.comparison) {
      onChange && onChange({ ...compObj, comparison: val });
    }
  };

  const handleInputChange = (e, key) => {
    const newVal = Number(e.target.value);

    // Reset the other option
    const resetKey = key === 'previous' ? 'lastYear' : 'previous';

    const newValues = {
      ...values,
      [key]: newVal,
      [resetKey]: 0,
    };

    setValues(newValues);
    onChange && onChange({ ...compObj, comparison: key, amount: newVal });
  };

  const getLabel = () => {
    const opt = options.find((o) => o.value === compObj?.comparison);
    console.log({ opt });
    if (opt) {
      return `Comparison: ${opt?.label || 'None'}`;
    } else {
      return `As of ${moment(selectedRange.start).format('DD-MMM-YYYY')} to ${moment(selectedRange.end).format('DD-MMM-YYYY')}`;
    }
  };

  return (
    <Box>
      <Button
        variant="outlined"
        size="small"
        onClick={handleOpen}
        startIcon={<BarChartIcon />}
        sx={{
          width: '100%',
          height: '2.5rem',
          textTransform: 'none',
        }}
      >
        {getLabel()}
      </Button>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleClose}
        MenuListProps={{ dense: true }}
        PaperProps={{ sx: { overflow: 'visible' } }}
        sx={{
          '.MuiMenu-list': {
            maxWidth: '20rem',
          },
        }}
      >
        {options.map((opt) => (
          <MenuItem key={opt.value} onClick={() => handleSelect(opt.value)}>
            <Box display="flex" justifyContent="space-between" width="100%" alignItems="center">
              {/* Left side: Tick and Label */}
              <Box display="flex" alignItems="center" gap={1}>
                {compObj?.comparison === opt.value ? <CheckIcon sx={{ fontSize: 14 }} /> : <Box width={14} />}
                <span>{opt.label}</span>
              </Box>

              {/* Right side: Input field for all except 'none' */}
              {opt.value !== 'none' && (
                <Box sx={{ ml: 2 }}>
                  <TextField
                    type="number"
                    size="small"
                    variant="standard"
                    value={values[opt.value]}
                    onChange={(e) => handleInputChange(e, opt.value)}
                    disabled={compObj?.comparison !== opt.value}
                    sx={{ width: 40 }}
                    inputProps={{ min: 1 }}
                  />
                </Box>
              )}
            </Box>
          </MenuItem>
        ))}

        <Divider />

        <MenuItem disableRipple>
          <Box display="flex" flexDirection="column" width="100%" gap={1} px={1}>
            <Box display="flex" gap={1}>
              {compObj?.comparison === '' ? <CheckIcon sx={{ fontSize: 14 }} /> : <Box width={14} />}
              <DatePicker
                selected={selectedRange?.start || null}
                onChange={(date) => {
                  onChange &&
                    onChange({
                      comparison: '',
                      amount: 0,
                      cingDate: {
                        start: date,
                        end: selectedRange?.end || date,
                      },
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
                  onChange &&
                    onChange({
                      comparison: '',
                      amount: 0,
                      cingDate: {
                        start: selectedRange?.start || date,
                        end: date,
                      },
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

export default ComparisonFilterDropdown;

// import React, { useState } from 'react';
// import { Box, Button, Menu, MenuItem, TextField, Typography, Divider } from '@mui/material';
// import BarChartIcon from '@mui/icons-material/BarChart';
// import moment from 'moment';

// const options = [
//   { label: 'No Comparison', value: 'none' },
//   { label: 'Previous Period', value: 'previous' },
//   { label: 'Same Period Last Year', value: 'lastYear' },
// ];

// const ComparisonFilterDropdown = ({ compObj, baseDate = moment(), onChange }) => {
//   const [anchorEl, setAnchorEl] = useState(null);
//   const [selected, setSelected] = useState(compObj?.comparison);
//   const [value, setValue] = useState(compObj?.amount);

//   const handleOpen = (e) => setAnchorEl(e.currentTarget);
//   const handleClose = () => setAnchorEl(null);

//   const handleSelect = (val) => {
//     setSelected(val);
//     triggerChange(val, compObj?.amount);
//   };

//   const handleInputChange = (e) => {
//     const newVal = Number(e.target.value);
//     setValue(newVal);
//     triggerChange(compObj?.comparison, newVal);
//   };

//   const triggerChange = (comparison, amount) => {
//     let comparisonDate = null;

//     if (comparison === 'previous') {
//       comparisonDate = moment(baseDate).subtract(amount, compObj?.periodType);
//     } else if (comparison === 'lastYear') {
//       comparisonDate = moment(baseDate).subtract(amount, 'years');
//     }

//     onChange && onChange({ comparison, amount, comparisonDate });
//   };

//   const getLabel = () => {
//     const opt = options.find((o) => o.value === selected);
//     return `Comparison: ${opt?.label || 'None'}`;
//   };

//   const getDateDisplay = () => {
//     if (compObj?.comparison === 'none') return null;

//     let comparisonDate = null;
//     if (compObj?.comparison === 'previous') {
//       comparisonDate = moment(baseDate).subtract(compObj?.amount, compObj?.periodType);
//     } else if (compObj?.comparison === 'lastYear') {
//       comparisonDate = moment(baseDate).subtract(compObj?.amount, 'years');
//     }

//     return (
//       <Typography variant="body2" color="text.secondary" sx={{ px: 2, pt: 1 }}>
//         Date: {comparisonDate?.format('DD-MMM-YYYY')}
//       </Typography>
//     );
//   };

//   return (
//     <Box>
//       <Button
//         variant="outlined"
//         size="small"
//         onClick={handleOpen}
//         startIcon={<BarChartIcon />}
//         sx={{
//           width: '100%',
//           height: '2.5rem',
//           textTransform: 'none',
//         }}
//       >
//         {getLabel()}
//       </Button>

//       <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose} MenuListProps={{ dense: true }}>
//         {options.map((opt) => (
//           <MenuItem key={opt.value} onClick={() => handleSelect(opt.value)}>
//             <Box display="flex" justifyContent="space-between" width="100%" alignItems="center">
//               <span>{opt.label}</span>
//               {compObj?.comparison === opt.value && compObj?.comparison !== 'none' && (
//                 <Box sx={{ ml: 2 }}>
//                   <TextField
//                     type="number"
//                     size="small"
//                     variant="standard"
//                     value={value}
//                     onChange={handleInputChange}
//                     sx={{ width: 40 }}
//                     inputProps={{ min: 1 }}
//                   />
//                 </Box>
//               )}
//             </Box>
//           </MenuItem>
//         ))}

//         <Divider />

//         {getDateDisplay()}
//       </Menu>
//     </Box>
//   );
// };

// export default ComparisonFilterDropdown;
