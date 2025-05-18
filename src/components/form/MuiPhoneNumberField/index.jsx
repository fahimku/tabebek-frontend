import React from 'react';
import { Controller } from 'react-hook-form';
import { InputAdornment, MenuItem, Select, TextField, Typography } from '@mui/material';
import { defaultCountries, FlagImage, parseCountry, usePhoneInput } from 'react-international-phone';

export const MuiPhoneNumberField = ({
  control,
  name,
  rules,
  defaultValue = '',
  label,
  required,
  onChangeCallback,
  ...restProps
}) => {
  const phoneInputProps = usePhoneInput({
    defaultCountry: 'sa',
    value: defaultValue,
    countries: defaultCountries,
    onChange: (data) => {
      if (onChangeCallback) onChangeCallback(data.phone, data);
    },
  });

  const { inputValue, handlePhoneValueChange, inputRef, country, setCountry } = phoneInputProps;

  return (
    <Controller
      name={name}
      control={control}
      rules={{
        required: required ? 'Phone number is required' : false,
        validate: (value) => {
          if (required && !value) {
            return 'Phone number is required';
          }
          if (required && value && !/^(\+?\d{1,4}[-.\s]?)?[1-9]\d{2,}[-.\s]?\d{3,}[-.\s]?\d{3,}$/.test(value)) {
            return 'Invalid phone number';
          }
          return true; // Validation passed
        },
        ...rules,
      }}
      render={({ field: { onChange, value }, fieldState: { error } }) => (
        <>
          <TextField
            variant="outlined"
            label={label || 'Phone No.'}
            color="primary"
            size="small"
            fullWidth
            required={required}
            placeholder="Phone"
            value={inputValue || value}
            onChange={(e) => {
              handlePhoneValueChange(e);
              onChange(e.target.value);
            }}
            type="tel"
            inputRef={inputRef}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start" style={{ marginRight: '2px', marginLeft: '-8px' }}>
                  <Select
                    MenuProps={{
                      style: {
                        height: '300px',
                        width: '360px',
                        top: '10px',
                        left: '-34px',
                      },
                      transformOrigin: {
                        vertical: 'top',
                        horizontal: 'left',
                      },
                    }}
                    sx={{
                      width: 'max-content',
                      fieldset: { display: 'none' },
                      '&.Mui-focused:has(div[aria-expanded="false"])': {
                        fieldset: { display: 'block' },
                      },
                      '.MuiSelect-select': {
                        padding: '8px',
                        paddingRight: '24px !important',
                      },
                      svg: { right: 0 },
                      color: 'primary',
                    }}
                    value={country.iso2}
                    onChange={(e) => setCountry(e.target.value)}
                    renderValue={(value) => <FlagImage iso2={value} style={{ display: 'flex' }} />}
                  >
                    {defaultCountries.map((c) => {
                      const country = parseCountry(c);
                      return (
                        <MenuItem key={country.iso2} value={country.iso2}>
                          <FlagImage iso2={country.iso2} style={{ marginRight: '8px' }} />
                          <Typography marginRight="8px">{country.name}</Typography>
                          <Typography color="gray">+{country.dialCode}</Typography>
                        </MenuItem>
                      );
                    })}
                  </Select>
                </InputAdornment>
              ),
            }}
            error={!!error}
            helperText={error?.message}
            {...restProps}
          />
        </>
      )}
    />
  );
};
