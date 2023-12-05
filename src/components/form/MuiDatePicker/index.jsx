import React from 'react';
// import PropTypes from "prop-types";
import TextField from '@mui/material/TextField';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DesktopDatePicker } from '@mui/x-date-pickers/DesktopDatePicker';
import { DatePicker } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { Controller } from 'react-hook-form';
import { format } from 'date-fns';

const MuiDatePicker = ({
  label,
  name,
  ispast,
  isfuture,
  value,
  maxDate,
  minDate,
  inputFormat,
  handleChange,
  control,
  readOnly,
  rules,
  isRequired,
  ...rest
}) => {
  return control ? (
    <>
      <LocalizationProvider dateAdapter={AdapterDateFns}>
        <Controller
          name={name}
          control={control}
          required={isRequired || false}
          render={({ field, fieldState }) => {
            // console.log(fieldState);
            return (
              <DesktopDatePicker
                label={label}
                name={name}
                inputFormat={inputFormat || 'dd-MM-yyyy'}
                disablePast={ispast || false}
                disableFuture={isfuture || false}
                views={['year', 'month', 'day']}
                readOnly={readOnly}
                maxDate={maxDate || ''}
                minDate={minDate || ''}
                value={field?.value}
                onChange={(newValue) => {
                  // field.onChange(format(newValue, 'dd-MM-yyyy'));
                  // console.log(format(newValue, 'dd-MM-yyyy'))
                  field.onChange(newValue);
                  if (handleChange) {
                    handleChange(newValue);
                  }
                }}
                sx={{
                  '& .css-7w1q46-MuiSvgIcon-root': {
                    // transform: "rotate(180deg)",
                    transform: 'scaleX(-1) !important',
                  },
                }}
                // onChange={(newValue) => {
                //   if (isValid(newValue)) {
                //     field.onChange(format(newValue, 'MM/dd/yyyy'));
                //     setValue(newValue);
                //   } else {
                //     console.log(newValue);
                //     setValue(newValue);
                //   }
                // }}
                renderInput={(params) => (
                  <TextField
                    fullWidth
                    size="small"
                    onKeyDown={(e) => e.preventDefault()}
                    focused
                    required={isRequired || false}
                    {...params}
                    {...rest}
                    error={fieldState?.error}
                  />
                )}
              />
            );
          }}
          rules={rules}
        />
      </LocalizationProvider>
    </>
  ) : (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <DesktopDatePicker
        label={label}
        name={name}
        inputFormat={inputFormat || 'dd-MM-yyyy'}
        disablePast={ispast || false}
        disableFuture={isfuture || false}
        views={['year', 'month', 'day']}
        readOnly={readOnly}
        maxDate={maxDate || ''}
        minDate={minDate || ''}
        value={value}
        onChange={(newValue) => {
          if (newValue !== '') {
            handleChange(newValue);
          } else {
            handleChange('');
          }
        }}
        sx={{
          '& .css-7w1q46-MuiSvgIcon-root': {
            // transform: "rotate(180deg)",
            transform: 'scaleX(-1) !important',
          },
        }}
        renderInput={(params) => (
          <TextField fullWidth size="small" onKeyDown={(e) => e.preventDefault()} focused {...params} {...rest} />
        )}
      />
    </LocalizationProvider>
  );
};

// MuiDatePicker.propTypes = {
//   label: PropTypes.string.isRequired,
//   value: PropTypes.string.isRequired,
//   name: PropTypes.string,
//   maxDate: PropTypes.string,
//   minDate: PropTypes.string,
//   inputFormat: PropTypes.string,
//   handleChange: PropTypes.func.isRequired,
// };

// MuiDatePicker.defaultProps = {
//   name: "Data",
//   inputFormat: "dd-MM-yyyy",
// };

export default MuiDatePicker;
{
  /* <Controller
control={control}
name={name}
render={({ field, fieldState: { error } }) => (
  <LocalizationProvider dateAdapter={AdapterDayjs}>
    <DatePicker
      label={label}
      name={name}
      inputFormat={inputFormat || 'dd-MM-yyyy'}
      disablePast={ispast || false}
      disableFuture={isfuture || false}
      readOnly={readOnly}
      maxDate={maxDate || ''}
      minDate={minDate || ''}
      value={field?.value}
      onChange={(newValue) => {
        field.onChange(newValue);
        if (handleChange) {
          handleChange(newValue);
        }
      }}
      sx={{
        '& .css-7w1q46-MuiSvgIcon-root': {
          transform: 'scaleX(-1) !important',
        },
      }}
      renderInput={(params) => (
        <TextField fullWidth size="small" onKeyDown={(e) => e.preventDefault()} focused {...params} />
      )}
    />
  </LocalizationProvider>
)}
rules={rules}
/> */
}
