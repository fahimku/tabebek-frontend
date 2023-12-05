import { Box, Tab, Tabs } from '@mui/material';
import React, { useState } from 'react';
import { TabPanel, a11yProps } from 'src/components/ui/TabPanel';
import WaseelApprovalSubmission from './WaseelApprovalSubmission';

const WaseelApprovalMain = () => {
  const [value, setValue] = useState(0);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };
  return (
    <>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
          <Tab label="Approval Submission" {...a11yProps(0)} />
          <Tab label="Approval Inquiry" {...a11yProps(0)} />
          <Tab label="Approval Notification" {...a11yProps(0)} />
        </Tabs>
      </Box>
      <TabPanel value={value} index={0} sx={{ overflow: 'scroll', maxHeight: '85vh' }}>
        <WaseelApprovalSubmission />
      </TabPanel>
    </>
  );
};

export default WaseelApprovalMain;
