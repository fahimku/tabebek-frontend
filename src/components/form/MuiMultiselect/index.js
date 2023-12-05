import React from 'react';
import PropTypes from 'prop-types';
import { Autocomplete, TextField } from '@mui/material';
import { customInput } from '../../../features/comapny-profile/profile.style';

const MuiMultiSelect = ({
  list,
  label,
  value,
  multiple,
  defaultValue,
  getOptionLabel,
  handleChange,
  onOpen,
  disabled,
  disableClearable,
}) => (
  <Autocomplete
    focused
    sx={customInput}
    size="small"
    multiple={multiple}
    disableClearable={disableClearable}
    freeSolo
    disabled={disabled}
    // filterSelectedOptions
    options={list}
    getOptionLabel={getOptionLabel}
    value={value}
    defaultValue={defaultValue}
    onChange={(e, newValue) => handleChange(newValue)}
    onOpen={(event) => onOpen(event)}
    renderInput={(params) => (
      <TextField
        {...params}
        focused
        sx={customInput}
        label={label}
        inputProps={{
          ...params.inputProps,
          autoComplete: 'new-password',
        }}
      />
    )}
  />
);

MuiMultiSelect.propTypes = {
  styleClass: PropTypes.string,
  list: PropTypes.array.isRequired,
  label: PropTypes.string.isRequired,
  getOptionLabel: PropTypes.object.isRequired,
  defaultValue: PropTypes.array,
  value: PropTypes.array,
  multiple: PropTypes.bool,
  disabled: PropTypes.bool,
  handleChange: PropTypes.func.isRequired,
  onOpen: PropTypes.func,
};

MuiMultiSelect.defaultProps = {
  //   styleClass: "btn-primary",
  multiple: false,
  onOpen: () => null,
};

export default MuiMultiSelect;

/* <MuiMultiSelect
list={businessUnitList}
label="Business Unit"
multiple={businessUnitList ? true : false}
value={businessUnit || [businessUnitList[0]]}
defaultValue={businessUnit || [businessUnitList[0]]}
getOptionLabel={(option) => option?.name || businessUnitList[0]?.name}
handleChange={setBusinessUnit}
/> */
