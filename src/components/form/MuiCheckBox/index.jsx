import React from 'react';
import PropTypes from 'prop-types';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Controller } from 'react-hook-form';

const MuiCheckBox = (props) => {
  const { label, name, rules, control, changehandler, value, defaultValue, disabled, color, size } = props;
  return control ? (
    <Controller
      control={control}
      name={name}
      defaultValue={defaultValue || false}
      render={({ field: { onChange, value } }) => (
        <FormControlLabel
          label={label}
          control={
            <Checkbox
              size={size || 'sm'}
              disabled={disabled}
              checked={value}
              onChange={(e) => {
                onChange(e);
                if (changehandler) {
                  changehandler(e);
                }
              }}
              sx={{
                '&.Mui-checked': {
                  color,
                },
              }}
            />
          }
          sx={{
            // '.MuiFormControlLabel-root': {
            //   marginRight: '14px',
            // },
            '& .MuiTypography-root': {
              fontSize: '12px',
            },
          }}
        />
      )}
      rules={rules}
    />
  ) : (
    <FormControlLabel
      label={label}
      defaultValue={defaultValue || false}
      control={
        <Checkbox
          size={size || 'sm'}
          disabled={disabled}
          checked={value || false}
          onChange={(e) => {
            if (changehandler) {
              changehandler(e.target.checked);
            }
          }}
          sx={{
            '&.Mui-checked': {
              color,
            },
          }}
        />
      }
      sx={{
        '& .MuiTypography-root': {
          fontSize: '12px',
        },
      }}
    />
  );
};

MuiCheckBox.propTypes = {
  label: PropTypes.string,
  color: PropTypes.string,
};

MuiCheckBox.defaultProps = {
  color: undefined,
  label: '',
  size: 'sm',
};

export default MuiCheckBox;
