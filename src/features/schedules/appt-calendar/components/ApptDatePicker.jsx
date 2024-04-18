import React, { useRef, useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import 'src/assets/ReactDatePicker.css';
import EventIcon from '@mui/icons-material/Event';
import { IconButton } from '@mui/material';

function CustomDatePicker() {
  const inputRef = useRef(null);
  const [startDate, setStartDate] = useState(new Date());
  // const [focusedInput, setFocusedInput] = useState(null);
  // console.log({ focusedInput, inputRef });

  const handleDateChange = (date) => {
    setStartDate(date);
  };

  const handleInputBlur = () => {};

  return (
    <div className="custom-date-picker-container">
      <label className="custom-date-picker-label focused">Date</label>
      <IconButton className="date-picker-icon">
        <EventIcon
          onClick={() => {
            inputRef?.current?.setFocus(true);
          }}
        />
      </IconButton>
      <DatePicker
        selected={startDate}
        onChange={(date) => handleDateChange(date)}
        className="custom-date-picker"
        customInput={<CustomInput onFocus={() => inputRef?.current?.focus()} onBlur={handleInputBlur} />}
        ref={inputRef}
      />
    </div>
  );
}
const CustomInput = React.forwardRef((props, ref) => <input ref={ref} {...props} />);

export default CustomDatePicker;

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
