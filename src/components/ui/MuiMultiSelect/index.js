import React, { useState } from 'react';
import Checkbox from '@material-ui/core/Checkbox';
import InputLabel from '@material-ui/core/InputLabel';
import ListItemIcon from '@material-ui/core/ListItemIcon';
import ListItemText from '@material-ui/core/ListItemText';
import MenuItem from '@material-ui/core/MenuItem';
import FormControl from '@material-ui/core/FormControl';
import Select from '@material-ui/core/Select';

import { MenuProps, useStyles } from './utils.js';
import { Box } from '@mui/material';
import MuiTextField from 'src/components/form/MuiTextField/index.jsx';
import { t } from 'i18next';

function MultiSelectDropDown({ label, options, selected, setSelected, hideAfter, disabled, onOpen, placeholder  }) {
  const classes = useStyles();
  const isAllSelected = options?.length > 0 && selected?.length === options?.length;

  const handleChange = (event) => {
    const value = event.target.value;
    // console.log({ value });

    if (value[value.length - 1] === 'all') {
      setSelected(selected?.length === options?.length ? [] : options);
      return;
    }
    setSelected(value);
  };

  const handleSearch = (newValue) => {
    var newlist = options?.filter((i) => i?.toLowerCase().includes(newValue?.toLowerCase()));
    setSelected(newlist);
  };

  return (
    <FormControl
      focused
      className={classes.formControl}
      sx={{
        '.MuiOutlinedInput-notchedOutline': {
          borderColor: (t) => `${t.palette.grey[300]} !important`,
          borderWidth: `1px !important`,
        },
      }}
    >
      <InputLabel id="mutiple-select-label" className={classes.inputLabel}>
        {label}
      </InputLabel>
      <Select
        aria-placeholder="avilable"
        labelId="mutiple-select-label"
        multiple
        size="small"
        disabled={disabled}
        value={selected || ''}
        onChange={handleChange}
        onOpen={onOpen}
        placeholder="Choose a character…"
        // renderValue={(selected) => selected?.map((i) => i?.name || i).join(', ')}
        renderValue={(selected) => {
          const displayCount = hideAfter || 10; // Number of items to display initially
          const totalSelected = selected.length;

          if (totalSelected > displayCount) {
            return `${selected
              .slice(0, displayCount)
              .map((item, index) => `${index + 1}. ${item?.name || item}`)
              .join(', ')} and ${totalSelected - displayCount} +`;
          }

          return selected.map((item, index) => `${index + 1}. ${item?.name || item}`).join(', ');
        }}
        MenuProps={MenuProps}
      >
        {/* <MenuItem
          disableRipple
          onMouseDown={(e) => e.preventDefault()} // prevent blur
        >
          <MuiTextField name="name" label="" changehandler={(newValue) => handleSearch(newValue)} />
        </MenuItem> */}
        <MenuItem
          value="all"
          classes={{
            root: isAllSelected ? classes.selectedAll : '',
          }}
        >
          <ListItemIcon>
            <Checkbox
              classes={{ indeterminate: classes.indeterminateColor }}
              checked={isAllSelected}
              indeterminate={selected?.length > 0 && selected?.length < options?.length}
            />
          </ListItemIcon>
          <ListItemText classes={{ primary: classes.selectAllText }} primary="Select All" />
        </MenuItem>
        {options.map((option) => (
          <MenuItem
            key={option}
            value={option}
            sx={{
              whiteSpace: 'normal',
            }}
          >
            <ListItemIcon>
              <Checkbox checked={selected?.indexOf(option) > -1} />
            </ListItemIcon>
            <ListItemText primary={option?.name || option || ''} />
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}

export default MultiSelectDropDown;
// .css-9ddj71-MuiInputBase-root-MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline
