import { Box, Tab, Tabs } from '@mui/material';
import React, { useState } from 'react';
import { TabPanel } from 'src/components/ui/TabPanel';
import { tabBox } from 'src/services/shared/sharedStyle';
import AllNotifications from './AllNotifications';
import NewNotifications from './NewNotifications';
import UnreadNotifications from './UnreadNotifications';

const NotificationsTabs = ({ setTabActive }) => {
  const [value, setValue] = useState(0);
  const handleChange = (_, newValue) => {
    setValue(newValue);
    setTabActive(newValue)
    console.log(newValue)
  };
  const tabs = [
    {
      label: 'All',
      TabPanel: <AllNotifications />,
      isShow: true,
    },
    {
      label: 'New',
      TabPanel: <NewNotifications />,
      isShow: true,
    },
    {
      label: 'Unread',
      TabPanel: <UnreadNotifications />,
      isShow: true,
    },
  ];
  return (
    <>
      <Box sx={tabBox}>
        <Tabs value={value} onChange={handleChange} aria-label="basic-tabs-patient">
          {tabs?.map((v, i) => v?.isShow && <Tab label={v?.label} value={i} />)}
        </Tabs>
      </Box>

      {tabs?.map(
        (v, i) =>
          v?.isShow && (
            <TabPanel
              value={value}
              index={i}
              sx={{
                height: '70vh',
                overflow: 'scroll',
              }}
            >
              {v?.TabPanel}
            </TabPanel>
          )
      )}
    </>
  );
};

export default NotificationsTabs;
