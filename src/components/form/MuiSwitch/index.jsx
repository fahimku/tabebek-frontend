import React from 'react';
import PropTypes from 'prop-types';
import { FormControlLabel, Switch } from '@mui/material';
import { Controller } from 'react-hook-form';

const MuiSwitch = (props) => {
  const { label, name, rules, control, changehandler, value, defaultValue, disabled, color } = props;
  return control ? (
    <Controller
      control={control}
      name={name}
      defaultValue={defaultValue || false}
      render={({ field: { onChange, value } }) => (
        <FormControlLabel
          label={label}
          control={
            <Switch
              size="sm"
              disabled={disabled}
              checked={value}
              onChange={(e) => {
                onChange(e);
                if (changehandler) {
                  changehandler(e);
                }
              }}
            />
          }
        />
      )}
      rules={rules}
    />
  ) : (
    <FormControlLabel
      label={label}
      defaultValue={defaultValue || false}
      control={
        <FormControlLabel
          label={label}
          control={
            <Switch
              size="sm"
              disabled={disabled}
              checked={value}
              onChange={(e) => {
                if (changehandler) {
                  changehandler(e.target.checked);
                }
              }}
            />
          }
        />
      }
    />
  );
};

MuiSwitch.propTypes = {
  label: PropTypes.string,
  color: PropTypes.string,
  value: PropTypes.bool,
};

MuiSwitch.defaultProps = {
  color: undefined,
  label: '',
  value: false,
};

export default MuiSwitch;
