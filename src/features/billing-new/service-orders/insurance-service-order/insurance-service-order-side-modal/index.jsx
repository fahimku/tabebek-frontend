import React, { useState } from 'react';
import { Box, Tab, Tabs } from '@mui/material';
import { TabPanel } from 'src/components/ui/TabPanel';
import { tabBox } from 'src/services/shared/sharedStyle';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import InsSOAllServices from './InsSOAllServices';
import InsSOAllPackages from './InsSOAllPackages';
import { t } from 'i18next';
import InsCashServices from './InsCashServices';
import InsCashPackages from './InsCashPackages';

const InsuranceSOSideModal = ({ open, close, doctorList, mainArrIndex = 0 }) => {
  const [value, setValue] = useState(0);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  return (
    <MuiSideModal open={open} close={close} title="services & packages">
      <Box sx={tabBox}>
        <Tabs value={value} onChange={handleChange} aria-label="services & packages">
          <Tab label={t('insurance_services')} value={0} />
          <Tab label={t('insurance_packages')} value={1} />
          <Tab label={t('services')} value={2} />
          <Tab label={t('packages')} value={3} />
        </Tabs>
      </Box>
      <TabPanel index={0} value={value}>
        <InsSOAllServices mainArrIndex={mainArrIndex} />
      </TabPanel>
      <TabPanel index={1} value={value}>
        <InsSOAllPackages mainArrIndex={mainArrIndex} />
      </TabPanel>
      <TabPanel index={2} value={value}>
        <InsCashServices doctorList={doctorList} mainArrIndex={mainArrIndex} />
      </TabPanel>
      <TabPanel index={3} value={value}>
        <InsCashPackages doctorList={doctorList} mainArrIndex={mainArrIndex} />
      </TabPanel>
    </MuiSideModal>
  );
};

export default InsuranceSOSideModal;
