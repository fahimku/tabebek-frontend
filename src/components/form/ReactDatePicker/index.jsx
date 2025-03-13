import React, { useRef } from 'react';
import PropTypes from 'prop-types';
import moment from 'moment';
import DatePicker from 'react-datepicker';
import InsertInvitationIcon from '@mui/icons-material/InsertInvitation';
import { t } from 'i18next';
import { Box, FormHelperText } from '@mui/material';
import styled from '@emotion/styled';

const CustomDatePicker = (props) => {
  const { label, formik, id,isTable, language, ...other } = props;
  const isClr = formik?.touched?.[id] && formik?.errors?.[id];

  return (
    <>
      <CustomDPWrapper color={isClr ? '#FF4842' : ''} isTable={isTable} language={language}>
        {!isTable && <label className="custom-date-picker-label focused">{label}</label>}
        <DatePicker
          {...props}
          id
          showIcon
          className={ "custom-date-picker"}
          dateFormat="dd/MM/yyyy"
          placeholderText="DD/MM/YYYY"
          peekNextMonth
          showMonthDropdown
          showYearDropdown
          dropdownMode="select"
          todayButton="Today"
          isClearable={props.isClearable === undefined ? true : Boolean(props.isClearable)}
          icon={<InsertInvitationIcon />}
          popperPlacement={language === "arabic" || language === 'english' ? "bottom" : "bottom-start"}
          // popperModifiers={language === "arabic" ? [
          //   {
          //     name: "preventOverflow",
          //     options: {
          //       boundary: "window",  // Ensures it doesn't get cut off
          //     },
          //   },
          //   {
          //     name: "flip",
          //     options: {
          //       fallbackPlacements: ["bottom"],  // Keeps it below
          //     },
          //   },
          // ] : []} // No extra modifiers for other languages
        
        />
      </CustomDPWrapper>
      {formik && id && formik.errors && formik.touched && (
        <FormHelperText error={Boolean(formik.touched[id] && formik.errors[id])}>
          {Boolean(formik.touched[id] && formik.errors[id]) && formik.errors[id]}
        </FormHelperText>
      )}
    </>
  );
};

export default CustomDatePicker;

CustomDatePicker.propTypes = {
  label: PropTypes.string,
};

CustomDatePicker.defaultProps = {
  label: t('date'),
  sDate: moment(),
  onChange: () => null,
  onBlur: () => null,
};

export const CustomDPWrapper = styled(Box)(({ theme, color , isTable, language}) => ({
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
    borderRadius: '8px !important',
    padding: '10px !important',
    transition: 'border-color 0.2s ease-out !important',
    paddingRight:isTable ? "0px !important": '30px !important',
  },
  '.custom-date-picker:focus': { outline: 'none !important' },
  '.react-datepicker-wrapper': { width: '100% !important' },
  '.react-datepicker__input-container input': {
    padding:isTable ? "0px !important" :'8px 12px !important',
    fontSize: '14px !important',
    borderRadius: '8px !important',
    border:isTable ? "0px !important": '1px solid #dcdcdc !important',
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
  '.react-datepicker__current-month,\n.react-datepicker-time__header': {
    display: 'none',
    fontSize: '16px !important',
    color: theme.palette.common.white || '#fff !important',
    marginTop: '5px !important',
    marginBottom: '5px !important',
  },
  // '.react-datepicker__navigation': { top: '10px !important' },
  '.react-datepicker__day-name,\n.react-datepicker__time-name': {
    fontSize: '14px !important',
    color: theme.palette.common.white || '#fff !important',
  },
  '.react-datepicker__day': {
    fontSize: '14px !important',
    color: '#000 !important',
  },
  '.react-datepicker__day--disabled,\n.react-datepicker__month-text--disabled,\n.react-datepicker__quarter-text--disabled,\n.react-datepicker__year-text--disabled':
    {
      color: '#ccc !important',
    },
  '.react-datepicker__day--today': {
    backgroundColor: theme.palette.primary.main || '#4fb6bb !important',
  },
  '.react-datepicker__day--selected': {
    backgroundColor: theme.palette.primary.main || '#4fb6bb !important',
    color: theme.palette.common.white || '#fff !important',
  },
  '.react-datepicker__day--keyboard-selected': {
    backgroundColor: theme.palette.primary.main || '#4fb6bb !important',
    color: theme.palette.common.white || '#fff !important',
  },
  ".react-datepicker-popper[data-placement^='bottom'] .react-datepicker__triangle": {
    fill: theme.palette.primary.main || '#4fb6bb !important',
    color: theme.palette.primary.main || '#4fb6bb !important',
  },
  '.react-datepicker-popper': { zIndex: '9999 !important' },
  '.react-datepicker-popper .react-datepicker__triangle': {
    stroke: '#aeaeae !important',
  },
  '.react-datepicker__year-read-view--down-arrow,\n.react-datepicker__month-read-view--down-arrow,\n.react-datepicker__month-year-read-view--down-arrow,\n.react-datepicker__navigation-icon::before':
    {
      borderColor: '#fff !important',
    },
  '.react-datepicker__input-container .react-datepicker__calendar-icon': {
    right: '0 !important',
    color: '#b0b0b0 !important',
  },
  '.date-picker-icon': {
    position: 'absolute !important',
    top: '50% !important',
    right: '3px !important',
    transform: 'translateY(-50%) !important',
    zIndex: '100 !important',
  },
  '.date-picker-icon .MuiSvgIcon-root': { fontSize: '1.2rem !important' },
  '.react-datepicker__close-icon': {
    left: language === "arabic" ? '10px !important' : theme.direction === 'rtl' ? `0 !important` : '',  
    right: language === "arabic" ? 'unset !important' : theme.direction === 'ltr' ? `0 !important` : '',  
  },
  '.react-datepicker__close-icon::after': {
    backgroundColor: '#ffffff !important',
    color: '#000 !important',
    fontSize: '1rem !important',
    width: '27px !important',
    height: '25px !important',
  },
  '.react-datepicker__calendar-icon': {
    visibility: language === "arabic" ? "hidden" : "visible",
  },
}));
