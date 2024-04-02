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
import { DateGrid } from 'src/features/schedules/styles';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { handleCalendarViewType } from '../../config/ClinicalSlice';
import moment from 'moment';
import { GetAptClinic } from '../../config/ClinicalApi';

const CalendarToolBar = ({ selectedDay, setSelectedDay, ...props }) => {
  const dispatch = useDispatch();
  const { viewType } = useSelector((state) => state.ClinicalSlice);
  const { userData } = useSelector((state) => state.AuthSlice);
  // console.log(props, 'props');

  const handleView = (i) => {
    props?.onView(i);
    dispatch(handleCalendarViewType(i));
  };

  const handleNxtPevDate = (type) => {
    const newDay = new Date(selectedDay).setDate(
      type === 'next' ? new Date(selectedDay).getDate() + 1 : new Date(selectedDay).getDate() - 1
    );

    const body = {
      staff_id: userData?.id,
      start_date: moment(newDay).format('DD-MM-YYYY'),
      // start_date: '08-03-2024',
      end_date: moment(newDay).format('DD-MM-YYYY'),
      search: '',
      start_point: 0,
      limit: 10,
    };
    dispatch(GetAptClinic(body));
    setSelectedDay(new Date(newDay));
  };

  const handleToday = () => {
    setSelectedDay(new Date());
    const body = {
      staff_id: userData?.id,
      start_date: moment().format('DD-MM-YYYY'),
      // start_date: '08-03-2024',
      end_date: moment().format('DD-MM-YYYY'),
      search: '',
      start_point: 0,
      limit: 10,
    };
    dispatch(GetAptClinic(body));
  };
  const handleCalendarDate = (newValue) => {
    setSelectedDay(new Date(newValue));
    const body = {
      staff_id: userData?.id,
      start_date: moment(newValue).format('DD-MM-YYYY'),
      // start_date: '08-03-2024',
      end_date: moment(newValue).format('DD-MM-YYYY'),
      search: '',
      start_point: 0,
      limit: 10,
    };
    dispatch(GetAptClinic(body));
  };

  return (
    <div>
      <Grid
        container
        spacing={1}
        className="apptFilters"
        sx={{
          display: 'flex',
          alignItems: 'center',
          marginBottom: '1rem',
          flexWrap: 'wrap',
        }}
      >
        <Grid item xs={12} md={2}>
          <h4>{props?.label}</h4>
        </Grid>
        <Grid item xs={12} md={4}></Grid>
        <DateGrid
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
        </DateGrid>
      </Grid>
    </div>
  );
};

export default CalendarToolBar;

CalendarToolBar.propTypes = {
  selectedDay: PropTypes.any,
  setSelectedDay: PropTypes.any,
};
