import { Box } from '@mui/material';
import React from 'react';
import ApptCalendarFilters from './ApptCalendarFilters';

const ApptCalendar = () => {
  return (
    <>
      <Box sx={apptWrapper}>
        <ApptCalendarFilters />
        Calendar
      </Box>
    </>
  );
};

export default ApptCalendar;

const apptWrapper = {
  boxShadow: '0px 1px 2px rgba(25, 39, 52, .05), 0px 0px 4px rgba(25, 39, 52, .1)',
  borderRadius: '10px',
  padding: '13px',
  backgroundColor: '#fff',
  marginTop: '5px',
};
