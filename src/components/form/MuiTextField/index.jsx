import React from 'react';
import PropTypes from 'prop-types';
import { FormControl, InputAdornment, InputLabel, OutlinedInput } from '@mui/material';
import { Controller } from 'react-hook-form';
import { ErrorText } from '../../../services/shared/sharedStyle';
import { getFixedAmount } from '../../../constants/helper';

const MuiTextField = (props) => {
  const {
    children,
    startAdornment,
    label,
    inputValue,
    name,
    type,
    control,
    rows,
    multiline,
    rules,
    margin,
    isRequired,
    disabled,
    changehandler,
    placeholder,
    pattern,
    readOnly,
    ref,
    bgColor,
    handleBlur,
    handleKeyDown,
  } = props;
  return control ? (
    <Controller
      control={control}
      name={name}
      defaultValue=""
      render={({ field, fieldState }) => (
        <>
          <FormControl
            focused
            fullWidth
            required={isRequired || false}
            variant="outlined"
            margin={margin}
            error={fieldState?.error}
          >
            <InputLabel htmlFor={`input-${name}`}>{label}</InputLabel>
            <OutlinedInput
              id={`${name}`}
              size="small"
              disabled={disabled}
              readOnly={readOnly || false}
              placeholder={placeholder || ''}
              type={type}
              value={inputValue || field.value}
              startAdornment={<InputAdornment position="start">{startAdornment}</InputAdornment>}
              endAdornment={<InputAdornment position="end">{children}</InputAdornment>}
              label={label}
              rows={rows}
              pattern={pattern}
              multiline={multiline}
              onChange={(e) => {
                if (type !== 'number') {
                  field.onChange(e);
                  if (changehandler) {
                    changehandler(e.target.value);
                  }
                } else if (changehandler) {
                  // changehandler(Number(getFixedAmount(e.target.value)).toString());
                  changehandler(parseFloat(e.target.value));
                } else {
                  field.onChange(e);
                }
              }}
              onBlur={(e) => {
                handleBlur && handleBlur(e.target.value);
              }}
              inputProps={{
                autocomplete: 'new-password',
                form: {
                  autocomplete: 'off',
                },
              }}
              sx={{
                paddingRight: disabled ? 0 : '14px',
                '& .MuiInputAdornment-root': {
                  display: disabled ? 'none' : 'flex',
                },
                backgroundColor: (t) => (disabled ? t.palette.gray.lighter : bgColor),
                '& input[type=number]': {
                  '-moz-appearance': 'textfield' /* Firefox */,
                },
                '& input[type=number]::-webkit-outer-spin-button': {
                  '-webkit-appearance': 'none',
                  margin: 0,
                },
                '& input[type=number]::-webkit-inner-spin-button': {
                  '-webkit-appearance': 'none',
                  margin: 0,
                },

                paddingRight: disabled ? 0 : '14px',
                '& .MuiInputAdornment-root': {
                  display: disabled ? 'none' : 'flex',
                },
                backgroundColor: (t) => (disabled ? t.palette.gray.lighter : bgColor),
              }}
              onKeyDown={(event) => {
                console.log(event);
                if (handleKeyDown) {
                  handleKeyDown(event);
                }
              }}
            />
            <ErrorText>{fieldState?.error?.message}</ErrorText>
          </FormControl>
        </>
      )}
      rules={rules}
    />
  ) : (
    <FormControl focused fullWidth required={isRequired} variant="outlined" margin={margin}>
      <InputLabel htmlFor={`input-${name}`}>{label}</InputLabel>
      <OutlinedInput
        id={`input-${name}`}
        size="small"
        ref={ref}
        placeholder={placeholder || ''}
        autoComplete={false}
        disabled={disabled}
        readOnly={readOnly || false}
        type={type}
        endAdornment={<InputAdornment position="end">{children}</InputAdornment>}
        label={label}
        rows={rows}
        multiline={multiline}
        value={inputValue}
        onChange={(e) => {
          if (type !== 'number') {
            changehandler(e.target.value);
          } else if (changehandler) {
            // changehandler(e.target.value);
            changehandler(Number(getFixedAmount(e.target.value)).toString());
          }
        }}
        onBlur={(e) => {
          handleBlur && handleBlur(e.target.value);
        }}
        inputProps={{
          autocomplete: 'new-password',
          form: {
            autocomplete: 'off',
          },
        }}
        onKeyDown={(event) => {
          if (handleKeyDown) {
            handleKeyDown(event);
          }
        }}
        sx={{
          paddingRight: disabled ? 0 : '14px',
          '& .MuiInputAdornment-root': {
            display: disabled ? 'none' : 'flex',
          },
          backgroundColor: (t) => (disabled ? t.palette.gray.lighter : bgColor),
          '& input[type=number]': {
            '-moz-appearance': 'textfield' /* Firefox */,
          },
          '& input[type=number]::-webkit-outer-spin-button': {
            '-webkit-appearance': 'none',
            margin: 0,
          },
          '& input[type=number]::-webkit-inner-spin-button': {
            '-webkit-appearance': 'none',
            margin: 0,
          },

          // paddingRight: disabled ? 0 : '14px',
          '& .MuiInputAdornment-root': {
            display: disabled ? 'none' : 'flex',
          },
          backgroundColor: bgColor,
        }}
      />
    </FormControl>
  );
};

MuiTextField.propTypes = {
  isRequired: PropTypes.bool,
  disabled: PropTypes.bool,
  changehandler: PropTypes.func,
  bgColor: PropTypes.string,
  handleBlur: PropTypes.func,
};

MuiTextField.defaultValue = {
  isRequired: false,
  disabled: false,
  changehandler: () => null,
  bgColor: '#fff !important',
  handleBlur: () => null,
};

export default MuiTextField;
