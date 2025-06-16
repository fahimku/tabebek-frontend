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

const ComparisonFilterDropdown = ({ compObj, onChange }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [selected, setSelected] = useState(compObj?.comparison);
  // const [value, setValue] = useState(compObj?.amount);
  const [values, setValues] = useState({
    previous: compObj?.comparison === 'previous' ? compObj.amount : 0,
    lastYear: compObj?.comparison === 'lastYear' ? compObj.amount : 0,
  });

  console.log({ compObj });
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
      triggerChange(val, compObj?.amount);
    }
  };

  // const handleInputChange = (e) => {
  //   const newVal = Number(e.target.value);
  //   setValue(newVal);
  //   triggerChange(compObj?.comparison, newVal); // ✅ this should update the date
  // };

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
    triggerChange(key, newVal);
  };

  const triggerChange = (comparison, amount) => {
    let comparisonDate = null;

    if (comparison === 'previous') {
      comparisonDate = moment(compObj?.cingDate).subtract(amount, compObj?.periodType);
    } else if (comparison === 'lastYear') {
      comparisonDate = moment(compObj?.cingDate).subtract(amount, 'years');
    } else {
      comparisonDate = moment(compObj?.cingDate); // ✅ Don't use `moment()` here
    }

    onChange && onChange({ comparison, amount, cingDate: comparisonDate });
  };

  const getDateDisplay = () => {
    if (compObj?.comparison === 'none') return null;

    let comparisonDate = null;
    if (compObj?.comparison === 'previous') {
      comparisonDate = moment(compObj?.cingDate).subtract(compObj?.amount, compObj?.periodType);
    } else if (compObj?.comparison === 'lastYear') {
      comparisonDate = moment(compObj?.cingDate).subtract(compObj?.amount, 'years');
    }

    return (
      <Typography variant="body2" color="text.secondary" sx={{ px: 2, pt: 1 }}>
        Date: {comparisonDate?.format('DD-MMM-YYYY')}
      </Typography>
    );
  };

  const handleManualChange = (date) => {
    onChange && onChange({ comparison: '', amount: 0, cingDate: date });
  };

  const getLabel = () => {
    const opt = options.find((o) => o.value === selected);
    return `Comparison: ${opt?.label || 'None'}`;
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
        PaperProps={{
          sx: {
            overflow: 'visible', // allows date picker popper to show fully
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

        <MenuItem divider disabled>
          As of
        </MenuItem>
        <MenuItem disableRipple>
          <Box display="flex" alignItems="center" gap={1} width="100%">
            {compObj?.comparison === '' ? <CheckIcon sx={{ fontSize: 14 }} /> : <Box width={14} />}
            <DatePicker
              selected={new Date(compObj?.cingDate)}
              onChange={handleManualChange}
              dateFormat="dd/MMM/yyyy"
              popperPlacement="bottom-start"
              popperClassName="mui-datepicker-popper"
              customInput={
                <TextField
                  label=""
                  fullWidth
                  variant="standard"
                  value={
                    compObj?.cingDate && moment(compObj.cingDate).isValid()
                      ? moment(compObj.cingDate).format('DD/MMM/YYYY')
                      : ''
                  }
                  sx={{ fontSize: 14 }}
                />
              }
            />
          </Box>
        </MenuItem>
        {/* {getDateDisplay()} */}
      </Menu>
    </Box>
  );
};

export default ComparisonFilterDropdown;
