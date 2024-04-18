import React, { useRef } from 'react';
import PropTypes from 'prop-types';
import DatePicker from 'react-datepicker';
import 'src/assets/ReactDatePicker.css';
import EventIcon from '@mui/icons-material/Event';
import { IconButton } from '@mui/material';
import moment from 'moment';

const CustomDatePicker = (props) => {
  const inputRef = useRef(null);
  const { label, sDate, onChange, onBlur, ...other } = props;

  return (
    <div className="custom-date-picker-container">
      <label className="custom-date-picker-label focused">{label}</label>
      <IconButton className="date-picker-icon">
        <EventIcon
          onClick={() => {
            inputRef?.current?.setFocus(true);
          }}
        />
      </IconButton>
      <DatePicker
        selected={sDate}
        onChange={(date) => onChange(date)}
        className="custom-date-picker"
        dateFormat="dd/mm/yyyy"
        customInput={<CustomInput onFocus={() => inputRef?.current?.focus()} onBlur={onBlur} />}
        ref={inputRef}
      />
    </div>
  );
};

const CustomInput = React.forwardRef((props, ref) => <input ref={ref} {...props} />);

export default CustomDatePicker;

CustomDatePicker.propTypes = {
  label: PropTypes.string,
  sDate: PropTypes.string,
  onChange: PropTypes.func.isRequired,
  onBlur: PropTypes.func.isRequired,
};

CustomDatePicker.defaultProps = {
  label: 'Date',
  sDate: moment(),
  onChange: () => null,
  onBlur: () => null,
};
