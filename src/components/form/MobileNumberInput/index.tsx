import { FormControl, InputAdornment, MenuItem, Select, TextField, Typography } from '@mui/material';
import React from 'react';
import { defaultCountries, FlagImage, parseCountry, usePhoneInput } from 'react-international-phone';
import { t } from 'i18next';
import { Controller } from 'react-hook-form';

const MobileNumberInput = ({
  control,
  name,
  isRequired = false,
  rules = {},
  label = 'Phone No.',
  placeholder = 'Phone',
  defaultCountries = [],
  country,
  setCountry,
  inputValue,
  handlePhoneValueChange,
  inputRef,
  margin = 'normal',
  disabled = false,
  ...restProps
}) => {
  return (
    <>
      <Controller
        control={control}
        name={name}
        defaultValue=""
        rules={rules}
        render={({ field, fieldState }) => (
          <FormControl
            fullWidth
            required={isRequired}
            variant="outlined"
            margin={margin}
            error={Boolean(fieldState?.error)}
          >
            <TextField
              {...field}
              variant="outlined"
              label={label}
              placeholder={placeholder}
              size="small"
              fullWidth
              type="tel"
              color="primary"
              value={inputValue}
              onChange={(e) => {
                handlePhoneValueChange(e);
                field.onChange(e.target.value);
              }}
              inputRef={inputRef}
              disabled={disabled}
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
                        fieldset: {
                          display: 'none',
                        },
                        '&.Mui-focused:has(div[aria-expanded="false"])': {
                          fieldset: {
                            display: 'block',
                          },
                        },
                        '.MuiSelect-select': {
                          padding: '8px',
                          paddingRight: '24px !important',
                        },
                        svg: {
                          right: 0,
                        },
                      }}
                      value={country.iso2}
                      onChange={(e) => setCountry(e.target.value)}
                      renderValue={(value) => <FlagImage iso2={value} style={{ display: 'flex' }} />}
                    >
                      {defaultCountries.map((c) => {
                        const countryData = parseCountry(c); // Assume parseCountry is your custom helper function
                        return (
                          <MenuItem key={countryData.iso2} value={countryData.iso2}>
                            <FlagImage iso2={countryData.iso2} style={{ marginRight: '8px' }} />
                            <Typography marginRight="8px">{countryData.name}</Typography>
                            <Typography color="gray">+{countryData.dialCode}</Typography>
                          </MenuItem>
                        );
                      })}
                    </Select>
                  </InputAdornment>
                ),
              }}
              {...restProps}
            />
          </FormControl>
        )}
      />
    </>
  );
};

export default MobileNumberInput;
