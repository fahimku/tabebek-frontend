import { FormControl, InputAdornment, MenuItem, Select, TextField, Typography } from '@mui/material';
import React from 'react';
import { defaultCountries, FlagImage, parseCountry, usePhoneInput } from 'react-international-phone';
import { t } from 'i18next';
import { Controller } from 'react-hook-form';

const MobileNoInput = ({
  value,
  onChange,
  label,
  disabled,
  control,
  isRequired = true,
  margin,
  name,
  readOnly,
  rules = {},
  placeholder,
  ...restProps
}) => {
  const { inputValue, handlePhoneValueChange, inputRef, country, setCountry } = usePhoneInput({
    defaultCountry: 'sa',
    value,
    countries: defaultCountries,
    onChange: (data) => {
      onChange?.(data.phone, data);
    },
  });

  return (
    <Controller
      control={control}
      name={name}
      defaultValue=""
      rules={{
        required: isRequired,
        validate: (value) => {
          if (isRequired) {
            // Split the value by spaces (assuming space separates the country code from the rest)
            const [, ...rest] = value.split(' ');

            // Join the array back to a string and extract numbers
            const extractedNumbers = rest.join('').match(/\d+/g);

            // If no numbers were extracted, return false
            if (!extractedNumbers) {
              return false;
            }

            // Join the extracted numbers into a single string
            const finalNo = extractedNumbers.join('');

            // Ensure the final number has exactly 9 digits
            return finalNo.length === 9;
          }
          return true;
        },

        ...rules,
      }}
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
            label={label || t('Phone No.')}
            color="primary"
            size="small"
            required={isRequired}
            focused
            fullWidth
            placeholder={placeholder || t('Phone')}
            value={inputValue}
            disabled={disabled}
            error={Boolean(fieldState?.error)}
            inputRef={inputRef}
            onChange={(e) => {
              handlePhoneValueChange(e);
              field.onChange(e.target.value);
            }}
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
            type="tel"
            {...restProps}
          />
          {fieldState?.error && (
            <Typography color="error" variant="caption">
              {fieldState.error.message}
            </Typography>
          )}
        </FormControl>
      )}
    />
  );
};

export default MobileNoInput;
