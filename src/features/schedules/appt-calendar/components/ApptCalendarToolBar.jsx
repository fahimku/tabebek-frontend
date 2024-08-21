import React from 'react';
import PropTypes from 'prop-types';
import Box from '@mui/material/Box';
import { Button, IconButton } from '@mui/material';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { ApptCalendarToolBarView } from 'src/features/schedules/styles';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import moment from 'moment';
import { handleApptCalDate, handleApptCalViewType, handleAptFilterBody } from '../config/ApptCalendarSlice';
import {
  CalendarApptsDayView,
  CalendarApptsListView,
  CalendarApptsWeekMonthView,
  GetStaffRoster,
} from '../config/ApptCalendarApi';
import { t } from 'i18next';
import i18n from 'src/i18n/i18n';

const ApptCalendarToolBar = (props) => {
  const dispatch = useDispatch();
  const { apptFilterObj, selectedDay, viewType, CalendarApptListView, isFilterChanged, calDateRange } = useSelector(
    (state) => state.ApptCalendarSlice
  );
  //&& CalendarApptListView?.length === 0

  const handleApptCalList = (dObj, vType) => {
    if (vType === 'agenda') {
      dObj.date = moment(dObj?.date).format('DD-MM-YYYY');
      dispatch(CalendarApptsListView(dObj));
    } else if (vType === 'day') {
      dObj.date = moment(dObj?.date).format('DD-MM-YYYY');
      dispatch(CalendarApptsDayView(dObj));
    } else if (vType === 'week') {
      const newStartDate = moment(dObj?.date).startOf('week').toDate();
      const newEndDate = moment(dObj?.date).endOf('week').toDate();
      const body = {
        start_date: moment(newStartDate).format('DD-MM-YYYY'),
        end_date: moment(newEndDate).format('DD-MM-YYYY'),
        patient_id: dObj?.patient_id,
        appointment_status: dObj?.appointment_status,
        practitioner_id: dObj?.practitioner_id,
        sub_speciality_id: dObj?.sub_speciality_id,
        allow_multiple_appointments: apptFilterObj?.staff_id?.allow_multiple_appointments,
      };
      dispatch(CalendarApptsWeekMonthView(body));
    }
  };

  const handleView = (i) => {
    props?.onView(i);
    dispatch(handleApptCalViewType(i));
    // if (isFilterChanged) {
    const body = {
      date: selectedDay,
      patient_id: apptFilterObj?.patient_id,
      appointment_status: apptFilterObj?.appt_status === 'All' ? '' : apptFilterObj?.appt_status,
      practitioner_id: apptFilterObj?.staff_id?.id || '',
      sub_speciality_id: apptFilterObj?.sub_sp_id === -1 ? '' : apptFilterObj?.sub_sp_id,
    };
    handleApptCalList(body, i);
    dispatch(
      handleAptFilterBody({
        check: 'filterCheck',
        newValue: false,
      })
    );
    // }
  };

  const handleDateApi = (date) => {
    dispatch(handleApptCalDate(moment(date).format('YYYY-MM-DD')));

    dispatch(
      GetStaffRoster({
        practitioner_id: apptFilterObj?.staff_id?.id,
        date: date ? moment(date).format('DD-MM-YYYY') : '',
        allow_multiple_appointments: apptFilterObj?.staff_id?.allow_multiple_appointments,
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const body = {
            date: date,
            // date: date ? moment(date).format('DD-MM-YYYY') : '',
            patient_id: apptFilterObj?.patient_id,
            appointment_status: apptFilterObj?.appt_status === 'All' ? '' : apptFilterObj?.appt_status,
            practitioner_id: apptFilterObj?.staff_id?.id || '',
            sub_speciality_id: apptFilterObj?.sub_sp_id === -1 ? '' : apptFilterObj?.sub_sp_id,
          };
          handleApptCalList(body, viewType);
        }
      });
  };

  const handleNxtDate = () => {
    let nextDate;
    if (viewType === 'month') {
      nextDate = moment(selectedDay).add(1, 'month').toDate();
    } else if (viewType === 'week') {
      nextDate = moment(selectedDay).add(1, 'week').toDate();
    } else {
      nextDate = moment(selectedDay).add(1, 'day').toDate();
    }
    handleDateApi(nextDate);
  };

  const handlePrevDate = () => {
    let prevDate;
    if (viewType === 'month') {
      prevDate = moment(selectedDay).subtract(1, 'month').toDate();
    } else if (viewType === 'week') {
      prevDate = moment(selectedDay).subtract(1, 'week').toDate();
    } else {
      prevDate = moment(selectedDay).subtract(1, 'day').toDate();
    }
    handleDateApi(prevDate);
  };

  const handleToday = () => {
    handleDateApi(new Date());
  };

  return (
    <>
      <Box
        className="apptFilters"
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mt: 1.5,
          mb: 1,
          flexWrap: 'wrap',
        }}
      >
        <h4>{props?.label}</h4>
        <ApptCalendarToolBarView
          item
          xs={12}
          md={6}
          sx={{
            justifyContent: 'flex-end !important',
            flexWrap: 'wrap',
          }}
        >
          <IconButton onClick={() => handlePrevDate()}>
            <ArrowBackIosNewIcon
              sx={{
                transform: i18n.dir() === 'ltr' ? '' : 'rotate(180deg)',
              }}
              color="primary"
            />
          </IconButton>
          <Button sx={todayStyle} onClick={() => handleToday()}>
            {t('today')}
          </Button>
          <IconButton onClick={() => handleNxtDate()}>
            <ArrowForwardIosIcon
              sx={{
                transform: i18n.dir() === 'ltr' ? '' : 'rotate(-180deg)',
              }}
              color="primary"
            />
          </IconButton>
          {props?.views?.map((i) => {
            return (
              <MuiSubmitBtn
                variant={viewType === i ? 'contained' : 'outlined'}
                text={i === 'agenda' ? t('list') : t(i)}
                width="4rem"
                height="1.5rem"
                onClick={() => handleView(i)}
              />
            );
          })}
        </ApptCalendarToolBarView>
      </Box>
    </>
  );
};

export default ApptCalendarToolBar;

// ApptCalendarToolBar.propTypes = {
//   selectedDay: PropTypes.any,
//   date: PropTypes.instanceOf(Date).isRequired,
//   localizer: PropTypes.object,
//   max: PropTypes.instanceOf(Date),
//   min: PropTypes.instanceOf(Date),
//   scrollToTime: PropTypes.instanceOf(Date),
// };

// ApptCalendarToolBar.range = (date, { localizer }) => {
//   const start = date;
//   const end = localizer.add(start, 2, 'day');

//   let current = start;
//   const range = [];

//   while (localizer.lte(current, end, 'day')) {
//     range.push(current);
//     current = localizer.add(current, 1, 'day');
//   }

//   return range;
// };

// ApptCalendarToolBar.navigate = (date, action, { localizer }) => {
//   switch (action) {
//     case Navigate.PREVIOUS:
//       return localizer.add(date, -3, 'day');

//     case Navigate.NEXT:
//       return localizer.add(date, 3, 'day');

//     default:
//       return date;
//   }
// };

// ApptCalendarToolBar.title = (date) => {
//   return moment(date).format('MMMM DD, YYYY');
// };

const todayStyle = {
  width: '4rem',
  height: '1.5rem',
};

{
  /* <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
              inputFormat="DD-MM-YYYY"
              value={selectedDay}
              onChange={(newValue) => handleCalendarDate(newValue)}
              renderInput={({ inputRef, inputProps, InputProps }) => (
                <Box className="dateBox">
                  <input size="small" ref={inputRef} {...inputProps} onKeyDown={(e) => e.preventDefault()} />
                  {InputProps?.endAdornment}
                </Box>
              )}
            />
          </LocalizationProvider> */
}

// const newDay = new Date(selectedDay).setDate(
//   type === 'next' ? new Date(selectedDay).getDate() + 1 : new Date(selectedDay).getDate() - 1
// );
