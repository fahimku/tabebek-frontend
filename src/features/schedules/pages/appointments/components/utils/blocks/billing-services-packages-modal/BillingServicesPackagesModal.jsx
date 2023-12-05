import React, { useState } from 'react';
import { Box, Tab, Tabs } from '@mui/material';
import MuiSideModal from '../../../../../../../../components/ui/MuiSideModal';
import { TabPanel, a11yProps } from 'src/components/ui/TabPanel';
import AllServices from './AllServices';
import AllPackages from './AllPackages';
import AssignedServices from './AssignedServices';
import AssignedPackages from './AssignedPackages';

const BillingServicesPackagesModal = ({ open, close }) => {
  const [tabvalue, setTabValue] = useState(0);

  const handleChange = (_, newValue) => {
    setTabValue(newValue);
  };

  return (
    <MuiSideModal open={open} close={close} title="services & packages">
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={tabvalue} onChange={handleChange} aria-label="basic tabs example">
          <Tab label="assigned services" {...a11yProps(0)} />
          <Tab label="assigned packages" {...a11yProps(1)} />
          <Tab label="services" {...a11yProps(2)} />
          <Tab label="packages" {...a11yProps(3)} />
        </Tabs>
      </Box>

      <TabPanel value={tabvalue} index={0}>
        <AssignedServices tabvalue={tabvalue} />
      </TabPanel>
      <TabPanel value={tabvalue} index={1}>
        <AssignedPackages tabvalue={tabvalue} />
      </TabPanel>
      <TabPanel value={tabvalue} index={2}>
        <AllServices tabvalue={tabvalue} />
      </TabPanel>
      <TabPanel value={tabvalue} index={3}>
        <AllPackages tabvalue={tabvalue} />
      </TabPanel>
    </MuiSideModal>
  );
};

export default BillingServicesPackagesModal;

// close={() => {
//   // singlePackageServicesList?.map((item, index) => {
//   //   dispatch(
//   //     handleBillPackageService({
//   //       check: 'qty',
//   //       index,
//   //       item,
//   //       value: item?.discount_amount,
//   //     })
//   //   );
//   // });
//   close();
// }}
