import React, { useRef } from 'react';
import PropTypes from 'prop-types';
import 'src/assets/ReactDatePicker.css';
import moment from 'moment';

const CustomDatePicker = (props) => {
  const { label, children, ...other } = props;

  return (
    <div className="custom-date-picker-container">
      <label className="custom-date-picker-label focused">{label}</label>
      {children}
    </div>
  );
};

export default CustomDatePicker;

CustomDatePicker.propTypes = {
  label: PropTypes.string,
};

CustomDatePicker.defaultProps = {
  label: 'Date',
  sDate: moment(),
  onChange: () => null,
  onBlur: () => null,
};

// const handleInputBlur = () => {
//   if (focusedInput === 'day') {
//     const dayValue = parseInt(inputRef?.current?.value, 10);
//     if (isNaN(dayValue) || dayValue < 1 || dayValue > 31) {
//       inputRef.current.value = '';
//     }
//   } else if (focusedInput === 'month') {
//     const monthValue = parseInt(inputRef?.current?.value, 10);
//     if (isNaN(monthValue) || monthValue < 1 || monthValue > 12) {
//       inputRef.current.value = '';
//     }
//   } else if (focusedInput === 'year') {
//     const yearValue = parseInt(inputRef?.current?.value, 10);
//     if (isNaN(yearValue)) {
//       inputRef.current.value = '';
//     }
//   }
// };

// const focusNextInput = () => {
//   if (focusedInput === 'day') {
//     const dateArr = inputRef?.current?.state?.inputValue?.split('/');
//     console.log(dateArr, 'inputRef?.current');
//     if (dateArr[0]?.length === 2) {
//       setFocusedInput('month');
//     }
//   } else if (focusedInput === 'month') {
//     const dateArr = inputRef?.current?.state?.inputValue?.split('/');
//     if (dateArr[1]?.length === 2) {
//       setFocusedInput('year');
//     }
//   }
// };

// const handleKeyDown = (e) => {
//   const { key, target } = e;
//   const dateArr = target?.value?.split('/');
//   console.log(target?.value, 'target?.value', dateArr, dateArr[0]?.length);

//   const newValue =
//     dateArr[0]?.length === 2 ? 'day' : dateArr[1]?.length === 2 ? 'month' : dateArr[0]?.length === 4 ? 'year' : '';

//   handleInputBlur(newValue);
// };
