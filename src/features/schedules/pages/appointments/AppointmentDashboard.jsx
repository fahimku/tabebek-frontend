import { Box, IconButton } from '@mui/material';
import React, { useState } from 'react';
import ListIcon from '@mui/icons-material/List';
import CalendarViewMonthIcon from '@mui/icons-material/CalendarViewMonth';
import AppointmentsMain from './AppointmentsMain';
import ApptListView from './components/utils/blocks/appt-list-view';
import { boxWrapper } from 'src/services/shared/sharedStyle';

const AppointmentDashboard = () => {
  const [isView, setIsView] = useState('Calendar');

  const handleView = (type) => {
    setIsView(type);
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
            backgroundColor: (t) => (isView === 'Calendar' ? t.palette.gray.lighter : ''),
            '.MuiSvgIcon-root': {
              color: (t) => (isView === 'Calendar' ? t.palette.secondary.main : ''),
              //   fontSize: '1.7rem',
            },
          }}
          onClick={() => handleView('Calendar')}
        >
          <CalendarViewMonthIcon />
        </IconButton>
        <IconButton
          sx={{
            backgroundColor: (t) => (isView === 'list' ? t.palette.gray.lighter : ''),
            '.MuiSvgIcon-root': {
              color: (t) => (isView === 'list' ? t.palette.secondary.main : ''),
              //   fontSize: '1.7rem',
            },
          }}
          onClick={() => handleView('list')}
        >
          <ListIcon />
        </IconButton>
      </Box>
      {isView === 'Calendar' ? (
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
