import React, { useState } from 'react';
import { Box, Tab, Tabs } from '@mui/material';
import { TabPanel } from 'src/components/ui/TabPanel';
import { useSelector } from 'react-redux';
import { tabBox } from 'src/services/shared/sharedStyle';
import MuiSideModal from 'src/components/ui/MuiSideModal';

import CreditSOAllServices from './CreditSOAllServices';
import CreditSoAllPackages from './CreditSoAllPackages';
// import InsSOAllPackages from './InsSOAllPackages';

const CreditSOSideModal = ({ open, close }) => {
  const { billAssignServicesList } = useSelector((state) => state.AppointmentSlice);
  const [docId, setDocId] = useState();
  // console.log(billAssignServicesList);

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
        <CreditSOAllServices />
      </TabPanel>
      <TabPanel index={1} value={value}>
        <CreditSoAllPackages />
      </TabPanel>
    </MuiSideModal>
  );
};

export default CreditSOSideModal;
