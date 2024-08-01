import { Box, Tab, Tabs } from '@mui/material';
import React, { useState } from 'react';
import { TabPanel, a11yProps } from '../../../../components/ui/TabPanel';
import PendingBulkApts from './pending-bulk-apts/PendingBulkApts';
import CompletedBulkApts from './completed-bulk-apts/CompletedBulkApts';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import GoBack from 'src/components/ui/GoBack';

const BulkAppointmentsMain = () => {
  const [value, setValue] = useState(0);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  return (
    <>
      <Box marginBottom={4}>
        <TitleWrapper>
          <GoBack to="/appointment" />
          <HeadTitle>{t('Bulk Appointment')}</HeadTitle>
        </TitleWrapper>
      </Box>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
          <Tab label="pending" {...a11yProps(0)} />
          <Tab label="completed" {...a11yProps(1)} />
        </Tabs>
      </Box>
      <TabPanel value={value} index={0}>
        <PendingBulkApts />
      </TabPanel>
      <TabPanel value={value} index={1}>
        <CompletedBulkApts />
      </TabPanel>
    </>
  );
};

export default BulkAppointmentsMain;
