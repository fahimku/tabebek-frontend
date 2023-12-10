import React from 'react';
import PropTypes from 'prop-types';
import { RadioGroup } from '@mui/material';
import { Controller } from 'react-hook-form';

const MuiRadioBtn = (props) => {
  const { name, radioDir, option, rules, control, defaultSelected, children } = props;
  return (
    <Controller
      rules={rules}
      control={control}
      defaultValue={defaultSelected}
      name={name}
      render={({ field }) => {
        if (option) {
          option(field.value);
        }
        return (
          <RadioGroup aria-required row={radioDir} {...field}>
            {children}
          </RadioGroup>
        );
      }}
    />
  );
};

MuiRadioBtn.propTypes = {
  label: PropTypes.string,
  radioDir: PropTypes.string,
  option: PropTypes.func,
  defaultSelected: PropTypes.string,
};

MuiRadioBtn.defaultProps = {
  label: '',
  radioDir: 'row',
  option: () => null,
  defaultSelected: '',
};

export default MuiRadioBtn;
