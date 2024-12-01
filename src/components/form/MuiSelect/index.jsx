import React from 'react';
import PropTypes from 'prop-types';
import { FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import { Controller } from 'react-hook-form';
import { ErrorText } from '../../../services/shared/sharedStyle';

const MuiSelect = (props) => {
  const {
    list,
    label,
    children,
    name,
    control,
    rules,
    placeholder,
    margin,
    isRequired,
    defaultValue,
    value,
    changeHandler,
    onOpen,
    disabled,
    handleKeyDown,
  } = props;
  return (
    <>
      {control ? (
        <Controller
          control={control}
          name={name}
          defaultValue={defaultValue}
          render={({ field, fieldState: { error } }) => (
            <>
              <FormControl
                focused
                fullWidth
                required={isRequired || false}
                defaultValue={defaultValue}
                variant="outlined"
                margin={margin}
                error={error}
              >
                <InputLabel
                  id={`select-${name}`}
                  //  htmlFor={`select-${name}`}
                >
                  {label}
                </InputLabel>
                <Select
                  labelId={`select-${name}`}
                  id={`select-${name}`}
                  size="small"
                  disabled={disabled}
                  displayEmpty
                  value={field.value}
                  label={label}
                  renderValue={(selected) => {
                    if (selected === '' || selected === undefined) {
                      return placeholder || '';
                    }
                    return selected;
                  }}
                  onChange={(e) => {
                    field.onChange(e.target.value);
                    if (changeHandler) {
                      changeHandler(e.target.value);
                    }
                  }}
                  onOpen={(e) => {
                    if (onOpen) {
                      onOpen(e);
                    }
                  }}
                >
                  {/* <MenuItem value="">Choose</MenuItem> */}
                  {children}
                  {list?.map((item) => (
                    <MenuItem value={item?.id}>{item?.title}</MenuItem>
                  ))}
                </Select>
                <ErrorText>{error?.message}</ErrorText>
              </FormControl>
            </>
          )}
          rules={rules}
        />
      ) : (
        <>
          <FormControl
            focused
            fullWidth
            required={isRequired || false}
            defaultValue={defaultValue}
            variant="outlined"
            margin={margin}
          >
            <InputLabel htmlFor={`select-${name}`}>{label}</InputLabel>
            <Select
              id={`select-${name}`}
              size="small"
              disabled={disabled}
              displayEmpty
              value={value}
              label={label}
              renderValue={(selected) => {
                console.log('placeholder', placeholder);
                if (selected === '') {
                  return placeholder || '';
                }
                return selected;
              }}
              onChange={(e) => changeHandler(e.target.value)}
              onOpen={(e) => {
                if (onOpen) {
                  onOpen(e);
                }
              }}
              onKeyDown={(event) => {
                if (handleKeyDown) {
                  handleKeyDown(event);
                }
              }}
            >
              {/* <MenuItem value="">Choose</MenuItem> */}
              {children}
              {list?.map((item) => (
                <MenuItem value={item?.id}>{item?.title}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </>
      )}
    </>
  );
};

export default MuiSelect;

MuiSelect.propTypes = {
  styleClass: PropTypes.string,
  label: PropTypes.string,
  value: PropTypes.string,
  list: PropTypes.array,
  changeHandler: PropTypes.func,
  onOpen: PropTypes.func,
  disabled: PropTypes.bool,
  defaultValue: PropTypes.string,
};

MuiSelect.defaultValue = {
  changeHandler: () => null,
  onOpen: () => null,
  styleClass: '',
  label: '',
  value: '',
  list: [],
  disabled: false,
  defaultValue: 'Select',
};

{
  /* <FormControl
                focused
                fullWidth
                required={isRequired || false}
                defaultValue={defaultValue}
                variant="outlined"
                placeholder="select"
                margin={margin}
                error={error}
              >
                <InputLabel htmlFor={`select-${name}`}>{label}</InputLabel>
                <Select
                  id={`select-${name}`}
                  label={label}
                  defaultValue={defaultValue || 'Select'}
                  placeholder="select"
                  size="small"
                  disabled={disabled}
                  value={field.value}
                  onChange={(e) => {
                    field.onChange(e.target.value);
                    if (changeHandler) {
                      changeHandler(e.target.value);
                    }
                  }}
                  onOpen={(e) => {
                    if (onOpen) {
                      onOpen(e);
                    }
                  }}
                >
                  <MenuItem value="Select">Select</MenuItem>
                  {children}
                  {list?.map((item) => (
                    <MenuItem value={item?.id}>{item?.title}</MenuItem>
                  ))}
                </Select>
                <ErrorText>{error?.message}</ErrorText>
              </FormControl> */
}

// <FormControl
//   focused
//   fullWidth
//   defaultValue={defaultValue}
//   required={isRequired || false}
//   variant="outlined"
//   margin={margin}
// >
//   <InputLabel htmlFor={`select-${name}`}>{label}</InputLabel>
//   <Select
//     id={`select-${name}`}
//     label={label}
//     size="small"
//     disabled={disabled}
//     defaultValue={defaultValue}
//     value={value}
//     onChange={(e) => changeHandler(e.target.value)}
//     onOpen={(e) => {
//       if (onOpen) {
//         onOpen(e);
//       }
//     }}
//   >
//     <MenuItem value="Select">Select</MenuItem>
//     {children}
//     {list?.map((item) => (
//       <MenuItem value={item?.id}>{item?.title}</MenuItem>
//     ))}
//   </Select>
// </FormControl>
