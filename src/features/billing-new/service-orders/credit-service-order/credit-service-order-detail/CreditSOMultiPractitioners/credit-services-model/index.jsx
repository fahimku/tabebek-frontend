import React, { useState } from 'react';
import { Box, Tab, Tabs } from '@mui/material';
import { TabPanel } from 'src/components/ui/TabPanel';
import { useSelector } from 'react-redux';
import { tabBox } from 'src/services/shared/sharedStyle';
import MuiSideModal from 'src/components/ui/MuiSideModal';

import CreditSoMultiDocAllServices from './CreditSoMultiDocAllServices';
import CreditSoMultiDocAllPackages from './CreditSoMultiDocAllPackages';

const CreditSOMultiDocSideModal = ({ open, close, mainArrIndex, setMainArrIndex }) => {

  const [value, setValue] = useState(0);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  return (
    <MuiSideModal open={open} close={close} title="services & packages">
      <Box sx={tabBox}>
        <Tabs value={value} onChange={handleChange} aria-label="services & packages">
          <Tab label="services" value={0} />
          <Tab label="Packages" value={1} />
        </Tabs>
      </Box>
      <TabPanel index={0} value={value}>
        <CreditSoMultiDocAllServices mainArrIndex={mainArrIndex} />
      </TabPanel>
      <TabPanel index={1} value={value}>
        <CreditSoMultiDocAllPackages mainArrIndex={mainArrIndex} />
      </TabPanel>
    </MuiSideModal>
  );
};

export default CreditSOMultiDocSideModal;
