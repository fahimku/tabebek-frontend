import React, { useState } from 'react';
import { Box, Tab, Tabs } from '@mui/material';
import { TabPanel } from 'src/components/ui/TabPanel';
import { useSelector } from 'react-redux';
import { tabBox } from 'src/services/shared/sharedStyle';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import { t } from 'i18next';
import MyApptServices from './MyApptServices';
import MyApptPackages from './MyApptPackages';

const BulkServicesModal = ({ open, close, isAdded }) => {
  const [value, setValue] = useState(0);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  return (
    <MuiSideModal open={open} close={close} title={t('services_packages')} width={40}>
      <Box sx={tabBox}>
        <Tabs value={value} onChange={handleChange} aria-label="services & packages">
          <Tab label={t('assigned_services')} value={0} />
          <Tab label={t('assigned_packages')} value={1} />
        </Tabs>
      </Box>
      <TabPanel index={0} value={value}>
        <MyApptServices isAdded={isAdded} />
      </TabPanel>
      <TabPanel index={1} value={value}>
        <MyApptPackages isAdded={isAdded} />
      </TabPanel>
    </MuiSideModal>
  );
};

export default BulkServicesModal;
