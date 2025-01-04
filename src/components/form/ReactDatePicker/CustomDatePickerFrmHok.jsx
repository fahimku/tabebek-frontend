import React, { forwardRef } from 'react';
import PropTypes from 'prop-types';
import { Controller } from 'react-hook-form';
import DatePicker from 'react-datepicker';
import InsertInvitationIcon from '@mui/icons-material/InsertInvitation';
import { FormHelperText } from '@mui/material';
import { CustomDPWrapper } from '.';

// Wrap DatePicker with forwardRef to pass ref properly
const ForwardedDatePicker = forwardRef((props, ref) => <DatePicker {...props} ref={ref} />);

const CustomDatePickerFrmHok = ({
  label,
  name,
  control,
  isRequired,
  rules,
  onChange,
  defaultValue,
  isTable,
  errors,
  ...props
}) => {
  return (
    <Controller
      name={name}
      control={control}
      defaultValue={defaultValue || null}
      rules={rules}
      render={({ field }) => {
        const error = errors?.[name]; // Get errors for this field

        return (
          <>
            <CustomDPWrapper isTable={isTable} color={error ? '#FF4842' : ''}>
              <label className="custom-date-picker-label focused">{(label || '') + (isRequired ? '*' : '')}</label>
              <ForwardedDatePicker
                {...props}
                // {...field}
                selected={field.value || null}
                onChange={(date) => {
                  onChange(date);
                  field.onChange(date);
                }}
                dateFormat="dd/MM/yyyy"
                placeholderText="DD/MM/YYYY"
                peekNextMonth
                showMonthDropdown
                showYearDropdown
                dropdownMode="select"
                todayButton="Today"
                isClearable={props.isClearable === undefined ? true : Boolean(props.isClearable)}
                icon={<InsertInvitationIcon />}
              />
            </CustomDPWrapper>
            {error && <FormHelperText error={Boolean(error)}>{error.message}</FormHelperText>}
          </>
        );
      }}
    />
  );
};

CustomDatePickerFrmHok.propTypes = {
  label: PropTypes.string,
  name: PropTypes.string.isRequired,
  control: PropTypes.object.isRequired, // React Hook Form control
  rules: PropTypes.object, // Validation rules for React Hook Form
  defaultValue: PropTypes.any,
  isTable: PropTypes.bool,
  errors: PropTypes.object, // Validation errors from React Hook Form
};

CustomDatePickerFrmHok.defaultProps = {
  label: 'Date',
  defaultValue: null,
};

export default CustomDatePickerFrmHok;
