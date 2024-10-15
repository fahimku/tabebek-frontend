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

function NewMultiSelectDropDown({ label, options, selected, setSelected, hideAfter, disabled, optionLabel }) {
  const classes = useStyles();
  const isAllSelected = options?.length > 0 && selected?.length === options?.length;

  const handleChange = (event) => {
    const value = event.target.value;
    // console.log({ value });
    console.log('option come here', event.target.value);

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

  const handleToggle = (option, index) => {
    // console.log('option come here', option, index);
    // if (optionLabel) {
    //   setSelected(
    //     (prevSelected) =>
    //       prevSelected.some((item) => item[optionLabel] === option[optionLabel])
    //         ? prevSelected.filter((item) => item[optionLabel] !== option[optionLabel]) // Uncheck
    //         : [...prevSelected, option] // Check
    //   );
    // } else {
    //   setSelected(
    //     (prevSelected) =>
    //       prevSelected.includes(option)
    //         ? prevSelected.filter((item) => item !== option) // Uncheck
    //         : [...prevSelected, option] // Check
    //   );
    // }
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
        labelId="mutiple-select-label"
        multiple
        size="small"
        disabled={disabled}
        value={selected || ''}
        onChange={handleChange}
        // renderValue={(selected) => selected?.map((i) => i?.name || i).join(', ')}
        renderValue={(selected) => {
          const displayCount = hideAfter || 10; // Number of items to display initially
          const totalSelected = selected.length;

          if (totalSelected > displayCount) {
            return `${selected
              .slice(0, displayCount)
              .map((item, index) => `${index + 1}. ${optionLabel ? item[optionLabel] : item}`)
              .join(', ')} and ${totalSelected - displayCount} +`;
          }

          return selected.map((item, index) => `${index + 1}. ${optionLabel ? item[optionLabel] : item}`).join(', ');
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
        {options.map((option, index) => {
          // const isChecked = () => {};
          console.log(
            Boolean(selected[index] && selected[index][optionLabel]),
            Boolean(option[index] && option[index][optionLabel])
          );
          return (
            <MenuItem key={option} value={option} onClick={() => handleToggle(option, index)}>
              <ListItemIcon>
                <Checkbox
                  checked={
                    optionLabel
                      ? selected.some((selectedItem) => selectedItem[optionLabel] === option[optionLabel])
                      : selected.includes(option)
                  }
                />
              </ListItemIcon>
              <ListItemText primary={optionLabel ? option[optionLabel] : option || ''} />
            </MenuItem>
          );
        })}
      </Select>
    </FormControl>
  );
}

export default NewMultiSelectDropDown;
// .css-9ddj71-MuiInputBase-root-MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline
