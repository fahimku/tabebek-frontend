import React, { useState } from 'react';
import { Box, Tab, Tabs } from '@mui/material';
import { TabPanel } from 'src/components/ui/TabPanel';
import { tabBox } from 'src/services/shared/sharedStyle';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import CreditSOAllServices from './CreditSOAllServices';
import CreditSoAllPackages from './CreditSoAllPackages';
import CashServices from './CashServices';
import CashPackages from './CashPackages';

const CreditSOSideModal = ({ open, close, doctorList, mainArrIndex }) => {
  const [value, setValue] = useState(0);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  return (
    <MuiSideModal open={open} close={close} title="services & packages">
      <Box sx={tabBox}>
        <Tabs value={value} onChange={handleChange} aria-label="services & packages">
          <Tab label="Credit Services" value={0} />
          <Tab label="Credit Packages" value={1} />
          <Tab label="Services" value={2} />
          <Tab label="Packages" value={3} />
        </Tabs>
      </Box>
      <TabPanel index={0} value={value}>
        <CreditSOAllServices mainArrIndex={mainArrIndex} />
      </TabPanel>
      <TabPanel index={1} value={value}>
        <CreditSoAllPackages mainArrIndex={mainArrIndex} />
      </TabPanel>
      <TabPanel index={2} value={value}>
        <CashServices doctorList={doctorList} mainArrIndex={mainArrIndex} />
      </TabPanel>
      <TabPanel index={3} value={value}>
        <CashPackages doctorList={doctorList} mainArrIndex={mainArrIndex} />
      </TabPanel>
    </MuiSideModal>
  );
};

export default CreditSOSideModal;
