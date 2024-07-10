import React, { useRef } from 'react';
import PropTypes from 'prop-types';
import 'src/assets/ReactDatePicker.css';
import moment from 'moment';
import DatePicker from 'react-datepicker';

const CustomDatePicker = (props) => {
  const { label, ...other } = props;

  return (
    <div className="custom-date-picker-container">
      <label className="custom-date-picker-label focused">{label}</label>
      <DatePicker
        {...props}
        className="custom-date-picker"
        dateFormat="dd/MM/yyyy"
        placeholderText="DD/MM/YYYY"
        peekNextMonth
        showMonthDropdown
        showYearDropdown
        dropdownMode="select"
        todayButton="Today"
        isClearable
      />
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

// import React, { useRef } from 'react';
// import PropTypes from 'prop-types';
// import 'src/assets/ReactDatePicker.css';
// import moment from 'moment';

// const CustomDatePicker = (props) => {
//   const { label, children, ...other } = props;

//   return (
//     <div className="custom-date-picker-container">
//       <label className="custom-date-picker-label focused">{label}</label>
//       {children}
//     </div>
//   );
// };

// export default CustomDatePicker;

// CustomDatePicker.propTypes = {
//   label: PropTypes.string,
// };

// CustomDatePicker.defaultProps = {
//   label: 'Date',
//   sDate: moment(),
//   onChange: () => null,
//   onBlur: () => null,
// };
