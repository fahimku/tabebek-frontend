import React, { useRef } from 'react';
import PropTypes from 'prop-types';
import DatePicker from 'react-datepicker';
import 'src/assets/ReactDatePicker.css';
import EventIcon from '@mui/icons-material/Event';
import { IconButton } from '@mui/material';
import moment from 'moment';

const CustomDatePicker = (props) => {
  const inputRef = useRef(null);
  const { label, children, ...other } = props;

  return (
    <div className="custom-date-picker-container">
      <label className="custom-date-picker-label focused">{label}</label>
      {children}
      {/* <IconButton
          className="date-picker-icon"
         
        >
          <EventIcon />
        </IconButton> */}
      {/* <DatePicker
        selected={sDate}
        onChange={(date) => onChange(date)}
        className="custom-date-picker"
        dateFormat="dd/mm/yyyy"
        placeholderText="DD/MM/YYYY"
        isClearable
        customInput={<CustomInput onFocus={() => inputRef?.current?.focus()} onBlur={onBlur} />}
        ref={inputRef}
      /> */}
    </div>
  );
};

// const CustomInput = React.forwardRef((props, ref) => <input ref={ref} {...props} />);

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
