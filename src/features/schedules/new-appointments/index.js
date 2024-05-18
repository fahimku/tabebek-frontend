import React, { useEffect, useState } from 'react';
import { Box, Grid } from '@mui/material';
import ApptHeader from './appt-header';
import { useSelector } from 'react-redux';
import ApptCalendarLayout from '../appt-calendar';
import ApptListView from '../pages/appointments/components/utils/blocks/appt-list-view';
import AddUpdateAppt from '../add-update-appt';

const NewApptDashboard = () => {
  const { isCalendarView } = useSelector((state) => state.ApptSlice);
  const { apptModal } = useSelector((state) => state.AddUpdateApptSlice);
  return (
    <>
      {/* main header */}
      <ApptHeader />
      <Grid container spacing={2}>
        <Grid item xs={12}>
          {isCalendarView ? (
            // list view
            <Box sx={apptWrapper}>
              <ApptListView />
            </Box>
          ) : (
            // calender view
            <ApptCalendarLayout />
          )}
        </Grid>
      </Grid>
      {/* {apptModal && <AddUpdateAppt />} */}
    </>
  );
};

export default NewApptDashboard;

const apptWrapper = {
  boxShadow: '0px 1px 2px rgba(25, 39, 52, .05), 0px 0px 4px rgba(25, 39, 52, .1)',
  borderRadius: '10px',
  padding: '13px',
  backgroundColor: '#fff',
  marginTop: '5px',
};
