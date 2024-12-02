import React, { forwardRef } from 'react';
import PropTypes from 'prop-types';
import moment from 'moment';
import DatePicker from 'react-datepicker';
import InsertInvitationIcon from '@mui/icons-material/InsertInvitation';
import { t } from 'i18next';
import { Box, FormHelperText } from '@mui/material';
import styled from '@emotion/styled';
import { Controller } from 'react-hook-form'; // Import Controller for React Hook Form

const TestPicker = forwardRef((props, ref) => {
  const {
    label,
    formik,
    id,
    control, // React Hook Form's control prop
    name,
    rules,
    error,
    ...other
  } = props;

  // Error handling: Check both Formik and React Hook Form for error state
  const isFormikError = formik?.touched?.[id] && formik?.errors?.[id];
  const errorText = isFormikError ? formik.errors[id] : error;

  const renderDatePicker = (field) => (
    <>
      <CustomDPWrapper color={errorText ? '#FF4842' : ''}>
        <label className="custom-date-picker-label focused">{label}</label>
        <DatePicker
          {...field}
          {...other}
          selected={field.value}
          ref={ref}
          id={id || name}
          className="custom-date-picker"
          dateFormat="dd/MM/yyyy"
          placeholderText="DD/MM/YYYY"
          peekNextMonth
          showMonthDropdown
          showYearDropdown
          dropdownMode="select"
          todayButton="Today"
          isClearable={props.isClearable ?? true}
          icon={<InsertInvitationIcon />}
        />
      </CustomDPWrapper>
      {errorText && <FormHelperText error={Boolean(errorText)}>{errorText}</FormHelperText>}
    </>
  );

  // Use Controller if control prop is provided, otherwise just render DatePicker
  return control ? (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => {
        console.log({ error });
        return renderDatePicker({
          ...field,
          error: error?.message,
        });
      }}
      rules={rules}
    />
  ) : formik ? (
    renderDatePicker({
      value: formik?.values?.[id] || '',
      onChange: formik?.handleChange,
      onBlur: formik?.handleBlur,
    })
  ) : (
    <CustomDPWrapper>
      <label className="custom-date-picker-label focused">{label}</label>
      <DatePicker
        {...props}
        id
        showIcon
        className="custom-date-picker"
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
  );
});

export default TestPicker;

TestPicker.propTypes = {
  label: PropTypes.string,
  formik: PropTypes.object,
  id: PropTypes.string,
  control: PropTypes.object, // React Hook Form control
  name: PropTypes.string, // React Hook Form name
  error: PropTypes.oneOfType([PropTypes.string, PropTypes.bool]),
  isClearable: PropTypes.bool,
};

TestPicker.defaultProps = {
  label: t('date'),
  sDate: moment(),
  onChange: () => null,
  onBlur: () => null,
};

export const CustomDPWrapper = styled(Box)(({ theme, color }) => ({
  position: 'relative !important',
  input: { fontSize: '12px !important' },
  '.custom-date-picker-label': {
    position: 'absolute !important',
    top: '8px !important',
    left: '0px !important',
    transition: 'all 0.2s ease-out !important',
    pointerEvents: 'none !important',
    color: `${color || theme.palette.primary.main} !important`,
    fontWeight: theme.typography.fontWeightBold,
    zIndex: '998 !important',
    background: 'white !important',
    paddingLeft: '5px !important',
    paddingRight: '5px !important',
  },
  '.custom-date-picker-label.focused': {
    transform: 'translateY(-20px) scale(0.75) !important',
  },
  '.custom-date-picker': {
    border: '1px solid #d1d5db !important',
    borderRadius: '4px !important',
    padding: '10px !important',
    transition: 'border-color 0.2s ease-out !important',
    paddingRight: '30px !important',
  },
  '.custom-date-picker:focus': { outline: 'none !important' },
  '.react-datepicker-wrapper': { width: '100% !important' },
  '.react-datepicker__input-container input': {
    padding: '8px 12px !important',
    fontSize: '14px !important',
    borderRadius: '4px !important',
    border: '1px solid #dcdcdc !important',
    outline: 'none !important',
    width: '100% !important',
    height: '2.5rem !important',
  },
  '.react-datepicker__portal': {
    position: 'fixed !important',
    zIndex: '9999 !important',
  },
  '.react-datepicker': { fontFamily: "'Roboto', sans-serif !important" },
  '.react-datepicker__header': {
    backgroundColor: theme.palette.primary.main || '#4fb6bb !important',
    borderBottom: 'none !important',
    borderTopLeftRadius: '4px !important',
    borderTopRightRadius: '4px !important',
    paddingTop: '8px !important',
  },
}));
