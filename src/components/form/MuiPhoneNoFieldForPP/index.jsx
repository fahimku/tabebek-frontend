import { FormControl, InputAdornment, MenuItem, Select, TextField, Typography } from '@mui/material';
import React from 'react';
import { defaultCountries, FlagImage, parseCountry, usePhoneInput } from 'react-international-phone';
import { t } from 'i18next';
import { Controller } from 'react-hook-form';
import { ErrorText } from 'src/services/shared/sharedStyle';

export const MuiPhoneNoFieldPP = ({
  value,
  onChange,
  label,
  disabled,
  control,
  isRequired,
  margin,
  name,
  readOnly,
  rules,
  placeholder,
  ...restProps
}) => {
  const { inputValue, handlePhoneValueChange, inputRef, country, setCountry } = usePhoneInput({
    defaultCountry: 'sa',
    value,
    countries: defaultCountries,
    onChange: (data) => {
      onChange(data.phone, data);
    },
  });

  return (
    <>
      {control ? (
        <Controller
          control={control}
          name={name}
          defaultValue=""
          // rules={{
          //   required: isRequired ? `${t('Phone number is required')}` : false,
          //   validate: (value) => {
          //     const phoneRegex = /^\+?[1-9]\d{1,14}$/; // E.164 format regex
          //     return phoneRegex.test(value) || `${t('Enter a valid phone number')}`;
          //   },
          //   ...rules,
          // }}
          render={({ field, fieldState }) => (
            <>
              <FormControl
                focused
                fullWidth
                required={isRequired || false}
                variant="outlined"
                margin={margin}
                // error={Boolean(fieldState?.error)}
              >
                <TextField
                  {...field}
                  variant="outlined"
                  label={label || t('Phone No.')}
                  color="primary"
                  size="small"
                  fullWidth
                  // required={isRequired}
                  placeholder={placeholder || t('Phone')}
                  focused
                  value={inputValue}
                  onChange={(e) => {
                    handlePhoneValueChange(e);
                    field.onChange(e.target.value);
                  }}
                  // error={Boolean(fieldState?.error)}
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
                  disabled={disabled}
                  {...restProps}
                />
                {/* <ErrorText>{fieldState?.error?.message}</ErrorText> */}
              </FormControl>
            </>
          )}
        />
      ) : (
        <TextField
          variant="outlined"
          label={label || t('Phone No.')}
          color="primary"
          size="small"
          fullWidth
          placeholder="Phone"
          focused
          value={inputValue}
          onChange={handlePhoneValueChange}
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
          {...restProps}
        />
      )}
    </>
  );
};
