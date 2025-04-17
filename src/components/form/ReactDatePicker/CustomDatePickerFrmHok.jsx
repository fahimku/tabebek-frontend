import React, { forwardRef, useCallback, useEffect, useRef } from 'react';
import ReactDOM from 'react-dom';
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
  const parentCellRef = useRef(null);

  const handleCalendarOpen = useCallback(() => {
    // Find parent table cell when calendar opens
    const input = document.activeElement;
    const tableCell = input?.closest('.hZZlND');
    if (tableCell) {
      tableCell.style.overflow = 'visible';
      parentCellRef.current = tableCell;
    }
  }, []);

  const handleCalendarClose = useCallback(() => {
    // Reset overflow when calendar closes
    if (parentCellRef.current) {
      parentCellRef.current.style.overflowY = 'hidden';
      parentCellRef.current.style.overflowx = 'scroll';
      parentCellRef.current = null;
    }
  }, []);

  // Cleanup if component unmounts with open calendar
  useEffect(() => {
    return () => {
      if (parentCellRef.current) {
        parentCellRef.current.style.overflowY = 'hidden';
        parentCellRef.current.style.overflowX = 'hidden';
      }
    };
  }, []);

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
                onCalendarOpen={handleCalendarOpen}
                onCalendarClose={handleCalendarClose}
                dropdownMode="select"
                todayButton="Today"
                isClearable={props.isClearable === undefined ? true : Boolean(props.isClearable)}
                popperContainer={({ children }) => {
                  return ReactDOM.createPortal(children, document.body);
                }}
                icon={<InsertInvitationIcon />}
              />
            </CustomDPWrapper>
            {error && <FormHelperText error={Boolean(error)}>{error.message}</FormHelperText>}
          </>
        )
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
