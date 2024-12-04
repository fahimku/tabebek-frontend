import { Grid } from '@mui/material';
import React, { useState } from 'react';
import NotificationHeader from './components/NotificationHeader';
import NotificationsTabs from './components/NotificationsTabs';

const NotificationMain = () => {
  const [tabActive, setTabActive] = useState(0);
  return (
    <>
      <NotificationHeader tabActive={tabActive} />
      <Grid container spacing={2} marginTop={0}>
        <Grid item xs={12}>
          <NotificationsTabs setTabActive={setTabActive} />
        </Grid>
      </Grid>
    </>
  );
};

export default NotificationMain;
