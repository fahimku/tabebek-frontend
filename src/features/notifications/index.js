import { Grid } from '@mui/material';
import React from 'react';
import NotificationHeader from './components/NotificationHeader';
import NotificationsTabs from './components/NotificationsTabs';

const NotificationMain = () => {
  return (
    <>
      <NotificationHeader />
      <Grid container spacing={2} marginTop={0}>
        <Grid item xs={12}>
          <NotificationsTabs />
        </Grid>
      </Grid>
    </>
  );
};

export default NotificationMain;
