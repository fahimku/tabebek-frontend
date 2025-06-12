import React, { useState } from 'react';
import { Box, Button, Menu, MenuItem, TextField, Typography, Divider } from '@mui/material';
import BarChartIcon from '@mui/icons-material/BarChart';
import moment from 'moment';

const options = [
  { label: 'No Comparison', value: 'none' },
  { label: 'Previous Period', value: 'previous' },
  { label: 'Same Period Last Year', value: 'lastYear' },
];

const ComparisonFilterDropdown = ({ compObj, baseDate = moment(), onChange }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [selected, setSelected] = useState(compObj?.comparison);
  const [value, setValue] = useState(compObj?.amount);

  const handleOpen = (e) => setAnchorEl(e.currentTarget);
  const handleClose = () => setAnchorEl(null);

  const handleSelect = (val) => {
    setSelected(val);
    triggerChange(val, compObj?.amount);
  };

  const handleInputChange = (e) => {
    const newVal = Number(e.target.value);
    setValue(newVal);
    triggerChange(compObj?.comparison, newVal);
  };

  const triggerChange = (comparison, amount) => {
    let comparisonDate = null;

    if (comparison === 'previous') {
      comparisonDate = moment(baseDate).subtract(amount, compObj?.periodType);
    } else if (comparison === 'lastYear') {
      comparisonDate = moment(baseDate).subtract(amount, 'years');
    }

    onChange && onChange({ comparison, amount, comparisonDate });
  };

  const getLabel = () => {
    const opt = options.find((o) => o.value === selected);
    return `Comparison: ${opt?.label || 'None'}`;
  };

  const getDateDisplay = () => {
    if (compObj?.comparison === 'none') return null;

    let comparisonDate = null;
    if (compObj?.comparison === 'previous') {
      comparisonDate = moment(baseDate).subtract(compObj?.amount, compObj?.periodType);
    } else if (compObj?.comparison === 'lastYear') {
      comparisonDate = moment(baseDate).subtract(compObj?.amount, 'years');
    }

    return (
      <Typography variant="body2" color="text.secondary" sx={{ px: 2, pt: 1 }}>
        Date: {comparisonDate?.format('DD-MMM-YYYY')}
      </Typography>
    );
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

      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose} MenuListProps={{ dense: true }}>
        {options.map((opt) => (
          <MenuItem key={opt.value} onClick={() => handleSelect(opt.value)}>
            <Box display="flex" justifyContent="space-between" width="100%" alignItems="center">
              <span>{opt.label}</span>
              {compObj?.comparison === opt.value && compObj?.comparison !== 'none' && (
                <Box sx={{ ml: 2 }}>
                  <TextField
                    type="number"
                    size="small"
                    variant="standard"
                    value={value}
                    onChange={handleInputChange}
                    sx={{ width: 40 }}
                    inputProps={{ min: 1 }}
                  />
                </Box>
              )}
            </Box>
          </MenuItem>
        ))}

        <Divider />

        {getDateDisplay()}
      </Menu>
    </Box>
  );
};

export default ComparisonFilterDropdown;
