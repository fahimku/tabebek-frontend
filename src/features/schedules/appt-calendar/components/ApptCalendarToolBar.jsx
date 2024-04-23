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
import { handleApptCalDate, handleApptCalViewType } from '../config/ApptCalendarSlice';
import { CalendarApptsDayView, CalendarApptsListView } from '../config/ApptCalendarApi';

const ApptCalendarToolBar = ({ ...props }) => {
  const dispatch = useDispatch();
  const { apptFilterObj, selectedDay, viewType } = useSelector((state) => state.ApptCalendarSlice);
  // console.log(userData, 'props');

  const handleApptCalList = (dObj, vType) => {
    if (vType === 'agenda') {
      dispatch(CalendarApptsListView(dObj));
    } else if (vType === 'day') {
      dispatch(CalendarApptsDayView(dObj));
    }
  };

  const handleView = (i) => {
    props?.onView(i);
    dispatch(handleApptCalViewType(i));
    if (i !== 'day' && i !== 'agenda') {
      const body = {
        date: moment(new Date()).format('DD-MM-YYYY'),
        patient_id: apptFilterObj?.patient_id,
        appointment_status: apptFilterObj?.appt_status === 'All' ? '' : apptFilterObj?.appt_status,
        practitioner_id: apptFilterObj?.staff_id?.id || '',
        sub_speciality_id: apptFilterObj?.sub_sp_id === -1 ? '' : apptFilterObj?.sub_sp_id,
      };
      handleApptCalList(body, i);
    }
  };

  const handleNxtPrevDate = (type) => {
    const newDay = new Date(selectedDay).setDate(
      type === 'next' ? new Date(selectedDay).getDate() + 1 : new Date(selectedDay).getDate() - 1
    );
    if (newDay) {
      dispatch(handleApptCalDate(moment(newDay).format('YYYY-MM-DD')));

      const body = {
        date: newDay ? moment(newDay).format('DD-MM-YYYY') : '',
        patient_id: apptFilterObj?.patient_id,
        appointment_status: apptFilterObj?.appt_status === 'All' ? '' : apptFilterObj?.appt_status,
        practitioner_id: apptFilterObj?.staff_id?.id || '',
        sub_speciality_id: apptFilterObj?.sub_sp_id === -1 ? '' : apptFilterObj?.sub_sp_id,
      };
      handleApptCalList(body, viewType);
    }
  };

  const handleToday = () => {
    dispatch(handleApptCalDate(new Date()));
    const body = {
      date: moment(new Date()).format('DD-MM-YYYY'),
      patient_id: apptFilterObj?.patient_id,
      appointment_status: apptFilterObj?.appt_status === 'All' ? '' : apptFilterObj?.appt_status,
      practitioner_id: apptFilterObj?.staff_id?.id || '',
      sub_speciality_id: apptFilterObj?.sub_sp_id === -1 ? '' : apptFilterObj?.sub_sp_id,
    };
    handleApptCalList(body, viewType);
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
          <IconButton onClick={() => handleNxtPrevDate('previous')}>
            <ArrowBackIosNewIcon color="primary" />
          </IconButton>
          <Button sx={todayStyle} onClick={() => handleToday()}>
            Today
          </Button>
          <IconButton onClick={() => handleNxtPrevDate('next')}>
            <ArrowForwardIosIcon color="primary" />
          </IconButton>
          {props?.views?.map((i) => {
            return (
              <MuiSubmitBtn
                variant={viewType === i ? 'contained' : 'outlined'}
                text={i === 'agenda' ? 'List' : i}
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

ApptCalendarToolBar.propTypes = {
  selectedDay: PropTypes.any,
};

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
