import React, { useState } from 'react';
import { Box, Tab, Tabs } from '@mui/material';
import { TabPanel } from 'src/components/ui/TabPanel';
import { tabBox } from 'src/services/shared/sharedStyle';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import InsApptAllServices from './InsApptAllServices';
import { t } from 'i18next';
// import InsSOAllPackages from './InsSOAllPackages';

const InsApptSideModal = ({ open, close }) => {
  const [value, setValue] = useState(0);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  return (
    <MuiSideModal open={open} close={close} title={t('services_packages')} width={40}>
      <Box sx={tabBox}>
        <Tabs value={value} onChange={handleChange} aria-label="services & packages">
          <Tab label={t('services')} value={0} />
        </Tabs>
      </Box>
      <TabPanel index={0} value={value}>
        <InsApptAllServices />
      </TabPanel>
    </MuiSideModal>
  );
};

export default InsApptSideModal;
