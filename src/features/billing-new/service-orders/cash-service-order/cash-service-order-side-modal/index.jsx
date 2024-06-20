import React, { useEffect, useState } from 'react';
import { Box, Tab, Tabs } from '@mui/material';
import { TabPanel } from 'src/components/ui/TabPanel';
import SOAllServices from './SOAllServices';
import SOAllPackages from './SOAllPackages';
import SOAssignedServices from './SOAssignedServices';
import SOAssignedPackages from './SOAssignedPackages';
import { useSelector } from 'react-redux';
import { tabBox } from 'src/services/shared/sharedStyle';
import MuiSideModal from 'src/components/ui/MuiSideModal';

const ServiceOrderSideModal = ({ open, close }) => {
  const { billAssignServicesList } = useSelector((state) => state.AppointmentSlice);
  // console.log(billAssignServicesList);

  const [value, setValue] = useState(0);

  useEffect(() => {
    if (billAssignServicesList?.allow_service && billAssignServicesList?.allow_package) {
      setValue(2);
    }
  }, [billAssignServicesList]);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  return (
    <MuiSideModal open={open} close={close} title="services & packages">
      <Box sx={tabBox}>
        <Tabs value={value} onChange={handleChange} aria-label="services & packages">
          <Tab label="assigned services" value={0} />
          <Tab label="assigned packages" value={1} />
          {billAssignServicesList?.allow_service && <Tab label="services" value={2} />}
          {billAssignServicesList?.allow_package && <Tab label="Packages" value={3} />}
        </Tabs>
      </Box>
      <TabPanel index={0} value={value}>
        <SOAssignedServices />
      </TabPanel>
      <TabPanel index={1} value={value}>
        <SOAssignedPackages />
      </TabPanel>
      <TabPanel index={2} value={value}>
        <SOAllServices />
      </TabPanel>
      <TabPanel index={3} value={value}>
        <SOAllPackages />
      </TabPanel>
    </MuiSideModal>
  );
};

export default ServiceOrderSideModal;
