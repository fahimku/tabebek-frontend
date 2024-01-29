import { Box, IconButton } from '@mui/material';
import React, { useState } from 'react';
import ListIcon from '@mui/icons-material/List';
import CalendarViewMonthIcon from '@mui/icons-material/CalendarViewMonth';
import AppointmentsMain from './AppointmentsMain';
import ApptListView from './components/utils/blocks/appt-list-view';
import { boxWrapper } from 'src/services/shared/sharedStyle';
import { useDispatch } from 'react-redux';
import { handleCalendarView } from './config/AppointmentSlice';
import { useSelector } from 'react-redux';

const AppointmentDashboard = () => {
  const dispatch = useDispatch();
  const { isCalendarView } = useSelector((state) => state.AppointmentSlice);

  const handleView = (type) => {
    dispatch(handleCalendarView(type));
  };
  return (
    <>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <IconButton
          sx={{
            backgroundColor: (t) => (isCalendarView === 'Calendar' ? t.palette.gray.lighter : ''),
            '.MuiSvgIcon-root': {
              color: (t) => (isCalendarView === 'Calendar' ? t.palette.secondary.main : ''),
            },
          }}
          onClick={() => handleView('Calendar')}
        >
          <CalendarViewMonthIcon />
        </IconButton>
        <IconButton
          sx={{
            backgroundColor: (t) => (isCalendarView === 'list' ? t.palette.gray.lighter : ''),
            '.MuiSvgIcon-root': {
              color: (t) => (isCalendarView === 'list' ? t.palette.secondary.main : ''),
            },
          }}
          onClick={() => handleView('list')}
        >
          <ListIcon />
        </IconButton>
      </Box>
      {isCalendarView === 'Calendar' ? (
        <Box sx={boxWrapper}>
          <AppointmentsMain />
        </Box>
      ) : (
        <Box sx={boxWrapper}>
          <ApptListView />
        </Box>
      )}
    </>
  );
};

export default AppointmentDashboard;
