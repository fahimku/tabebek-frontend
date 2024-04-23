import { Box } from '@mui/material';
import React from 'react';
import ApptCalendarFilters from './ApptCalendarFilters';
import { useSelector } from 'react-redux';
import ApptDndCalendar from './ApptDndCalendar';

const ApptCalendarLayout = () => {
  const { isShowApptFilter, apptFilterObj } = useSelector((state) => state.ApptCalendarSlice);
  return (
    <>
      <Box sx={apptWrapper}>
        {isShowApptFilter && <ApptCalendarFilters />}
        {apptFilterObj?.staff_id?.id ? (
          <ApptDndCalendar />
        ) : (
          <span>Please select Practitioner to view appointments.</span>
        )}
      </Box>
    </>
  );
};

export default ApptCalendarLayout;

const apptWrapper = {
  boxShadow: '0px 1px 2px rgba(25, 39, 52, .05), 0px 0px 4px rgba(25, 39, 52, .1)',
  borderRadius: '10px',
  padding: '13px',
  backgroundColor: '#fff',
  marginTop: '5px',
};
