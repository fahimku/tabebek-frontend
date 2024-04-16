import React from 'react';
import PropTypes from 'prop-types';
import Box from '@mui/material/Box';
import { Grid, IconButton } from '@mui/material';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { ApptCalendarToolBarView } from 'src/features/schedules/styles';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import moment from 'moment';
import {
  handleCalDate,
  handleCalendarViewType,
} from 'src/features/clinical/clinical-doctor-calendar/config/ClinicalCalendarSlice';
import { ClinicAppts } from 'src/features/clinical/clinical-doctor-calendar/config/ClinicalCalendarApi';

const ApptCalendarToolBar = ({ ...props }) => {
  const dispatch = useDispatch();
  const { viewType, selectedDay } = useSelector((state) => state.ClinicalCalendarSlice);
  const { userData } = useSelector((state) => state.AuthSlice);
  // console.log(userData, 'props');

  const handleView = (i) => {
    props?.onView(i);
    dispatch(handleCalendarViewType(i));
  };

  const handleNxtPevDate = (type) => {
    const newDay = new Date(selectedDay).setDate(
      type === 'next' ? new Date(selectedDay).getDate() + 1 : new Date(selectedDay).getDate() - 1
    );
    // const currentDate = moment(new Date(selectedDay), 'YYYY-MM-DD');
    // const newDateValue =
    //   type === 'next' ? currentDate.clone().add(24, `hours`) : currentDate.clone().subtract(24, `hours`);
    // console.log(newDay, selectedDay);
    const body = {
      user_id: userData?.id,
      start_date: moment(newDay).format('DD-MM-YYYY'),
      end_date: moment(newDay).format('DD-MM-YYYY'),
    };
    dispatch(ClinicAppts(body));
    if (newDay) {
      dispatch(handleCalDate(moment(newDay).format('YYYY-MM-DD')));
    }
  };

  const handleToday = () => {
    dispatch(handleCalDate(new Date()));
    const body = {
      user_id: userData?.id,
      start_date: moment().format('DD-MM-YYYY'),
      end_date: moment().format('DD-MM-YYYY'),
    };
    dispatch(ClinicAppts(body));
  };
  const handleCalendarDate = (newValue) => {
    dispatch(handleCalDate(new Date(newValue)));
    const body = {
      user_id: userData?.id,
      start_date: moment(newValue).format('DD-MM-YYYY'),
      end_date: moment(newValue).format('DD-MM-YYYY'),
    };
    dispatch(ClinicAppts(body));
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
          <IconButton
            sx={{
              '.MuiSvgIcon-root': {
                fontSize: '1rem',
              },
            }}
            className=""
            onClick={() => handleNxtPevDate('previous')}
          >
            <ArrowBackIosNewIcon color="primary" />
          </IconButton>
          <IconButton
            sx={{
              '.MuiSvgIcon-root': {
                fontSize: '1rem',
              },
            }}
            className=""
            marginLeft={0.1}
            onClick={() => handleNxtPevDate('next')}
          >
            <ArrowForwardIosIcon color="primary" />
          </IconButton>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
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
          </LocalizationProvider>
          <MuiSubmitBtn text="Today" width="4rem" height="1.5rem" onClick={() => handleToday()} />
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
