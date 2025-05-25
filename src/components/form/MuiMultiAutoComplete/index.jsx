import React from 'react';
import PropTypes from 'prop-types';
import { Autocomplete, InputAdornment, TextField } from '@mui/material';
import { Controller } from 'react-hook-form';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import theme from 'src/theme/theme1';
import { t } from 'i18next';

const MuiMultiAutoComplete = ({
  list,
  label,
  name,
  getOptionLabel,
  isOptionEqualToValue,
  control,
  changehandler,
  rules,
  isRequired,
  defaultValue,
  value,
  getOptionDisabled,
  disabled,
  onInputChange,
  placeholder,
  inputValue,
  disableClearable,
  endIcon,
  renderOption,
  loading,
  open,
  onOpen,
  onClose,
  handleKeyDown,
  popupIcon,
  isTable,
  ref,
  helperText,
  multiple,
}) =>
  control ? (
    <Controller
      name={name}
      control={control}
      rules={rules}
      // defaultValue={defaultValue}
      render={({ field, fieldState }) => {
        return (
          <Autocomplete
            {...field}
            size="small"
            multiple={multiple}
            id={`autocomplete-${name}`}
            inputref={ref || null}
            options={list}
            disableClearable={disableClearable}
            popupIcon={popupIcon || <ArrowDropDownIcon />}
            disabled={disabled}
            sx={{
              '& .css-p3eerg-MuiInputBase-root-MuiOutlinedInput-root fieldset': {
                border: isTable && 'transparent !important',
              },
            }}
            autoSelect={false}
            isOptionEqualToValue={isOptionEqualToValue}
            getOptionLabel={getOptionLabel || ''}
            getOptionDisabled={getOptionDisabled}
            // inputValue={inputValue || ''}
            renderOption={renderOption !== null && renderOption}
            onInputChange={(_, value) => {
              if (onInputChange) {
                onInputChange(value);
              }
            }}
            value={field?.value || ''}
            onChange={(e, data, reason) => {
              field.onChange(data);
              changehandler(e, data, reason);
            }}
            open={open}
            onOpen={(e) => onOpen(e.target.value)}
            onClose={(e) => onClose(e.target.value)}
            renderInput={(params) => {
              params.inputProps.onKeyDown = handleKeyDown || null;
              params.InputProps.endAdornment = (
                <>
                  <InputAdornment position="end">{endIcon}</InputAdornment>
                  {params.InputProps.endAdornment}
                </>
              );
              return (
                <TextField
                  {...params}
                  id={`autocomplete-${name}`}
                  label={label}
                  placeholder={t(placeholder)}
                  required={isRequired}
                  focused
                  variant="outlined"
                  error={!!fieldState.error}
                  helperText={helperText}
                  // sx={{
                  //   paddingRight: disabled ? 0 : '14px',
                  //   '& .MuiInputAdornment-root': {
                  //     display: disabled ? 'flex' : 'flex',
                  //   },
                  //   backgroundColor: disabled ? theme.palette.grey[300] : bgColor,
                  // }}
                />
              );
            }}
          />
        );
      }}
    />
  ) : (
    <Autocomplete
      size="small"
      inputref={ref || null}
      id={`autocomplete-${name}`}
      options={list}
      defaultValue={defaultValue}
      disabled={disabled}
      disableClearable={disableClearable}
      popupIcon={popupIcon || <ArrowDropDownIcon />}
      getOptionLabel={getOptionLabel}
      getOptionDisabled={getOptionDisabled}
      isOptionEqualToValue={isOptionEqualToValue}
      loading={loading}
      open={open}
      onOpen={(e) => onOpen(e.target.value)}
      onClose={(e) => onClose(e.target.value)}
      inputValue={inputValue || ''}
      onInputChange={(_, value) => {
        if (onInputChange) {
          onInputChange(value);
        }
      }}
      value={value || ''}
      onChange={(_, data) => changehandler(data)}
      renderOption={renderOption !== null && renderOption}
      renderInput={(params) => {
        params.inputProps.onKeyDown = handleKeyDown || null;
        params.InputProps.endAdornment = (
          <>
            <InputAdornment position="end">{endIcon}</InputAdornment>
            {params.InputProps.endAdornment}
          </>
        );
        return (
          <TextField
            {...params}
            id={`autocomplete-${name}`}
            label={label}
            placeholder={t(placeholder)}
            focused
            variant="outlined"
          />
        );
      }}
    />
  );

MuiMultiAutoComplete.propTypes = {
  styleClass: PropTypes.string,
  list: PropTypes.array.isRequired,
  label: PropTypes.string.isRequired,
  getOptionLabel: PropTypes.object,
  value: PropTypes.object,
  isRequired: PropTypes.bool,
  changehandler: PropTypes.func,
  onOpen: PropTypes.func,
  onClose: PropTypes.func,
  isTable: PropTypes.bool,
  getOptionDisabled: PropTypes.func,
};

MuiMultiAutoComplete.defaultProps = {
  changehandler: () => null,
  onOpen: () => null,
  onClose: () => null,
  getOptionDisabled: () => false,
  isRequired: false,
  list: [],
  label: '',
  placeholder: t('choose'),
};

export default MuiMultiAutoComplete;

/* 
  <Autocomplete
          {...field}
          size="small"
          // freeSolo
          id={`autocomplete-${name}`}
          // filterSelectedOptions
          options={list}
          value={value}
          getOptionLabel={getOptionLabel}
          isOptionEqualToValue={isOptionEqualToValue}
          onChange={(_, data) => {
            onChange(data);
            changehandler(data);
          }}
          renderInput={(params) => (
            <TextField
              {...params}
              required
              error={error ? true : false}
              focused
              inputRef={ref}
              label={label}
              helperText={error?.message}
              inputProps={{
                ...params.inputProps,
                autoComplete: null,
              }}
            />
          )}
        />
        <p>{console.log(error)}</p>
      </>
  */
