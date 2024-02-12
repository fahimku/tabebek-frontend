import React, { useEffect, useState } from 'react';
import { Box, Tab, Tabs } from '@mui/material';
import MuiSideModal from '../../../../../../../../components/ui/MuiSideModal';
import { TabPanel } from 'src/components/ui/TabPanel';
import AllServices from './AllServices';
import AllPackages from './AllPackages';
import AssignedServices from './AssignedServices';
import AssignedPackages from './AssignedPackages';
import { useSelector } from 'react-redux';
import { tabBox } from 'src/services/shared/sharedStyle';

const ServicesAndPackagesModal = ({ open, close, pType, isAdded }) => {
  const { billAssignServicesList } = useSelector((state) => state.AppointmentSlice);
  // console.log(billAssignServicesList);

  const [value, setValue] = useState(0);
  const [modelData, setModelData] = useState(null);

  useEffect(() => {
    if (pType !== 'Cash' && billAssignServicesList?.allow_service && billAssignServicesList?.allow_package) {
      setValue(2);
    }
  }, [billAssignServicesList]);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };
  console.log("abc",modelData)

  return (
    <MuiSideModal open={open} close={close} title="services">
      <Box sx={tabBox}>
        <Tabs value={value} onChange={handleChange} aria-label="services">
          {/* <Tab label="services" value={0} /> */}
          <Tab label="assigned services" value={0} />
          <Tab label="assigned packages" value={1} />
          {modelData?.allow_service && <Tab label="services" value={2} />}
          {modelData?.allow_package && <Tab label="Packages" value={3} />}
        </Tabs>
      </Box>
      {/* <TabPanel index={0} value={value}>
        <AllServices isAdded={isAdded} />
      </TabPanel> */}
      <TabPanel index={0} value={value}>
        <AssignedServices setModelData={setModelData} isAdded={isAdded} />
      </TabPanel>
      <TabPanel index={1} value={value}>
        <AssignedPackages isAdded={isAdded} />
      </TabPanel>
      <TabPanel index={2} value={value}>
        <AllServices isAdded={isAdded} />
      </TabPanel>
      <TabPanel index={3} value={value}>
        <AllPackages isAdded={isAdded} />
      </TabPanel>
    </MuiSideModal>
  );
};

export default ServicesAndPackagesModal;
