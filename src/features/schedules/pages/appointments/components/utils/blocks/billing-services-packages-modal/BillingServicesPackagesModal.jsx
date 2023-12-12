import React, { useEffect, useState } from 'react';
import { Box, Tab, Tabs } from '@mui/material';
import MuiSideModal from '../../../../../../../../components/ui/MuiSideModal';
import { TabPanel, a11yProps } from 'src/components/ui/TabPanel';
import AllServices from './AllServices';
import AllPackages from './AllPackages';
import AssignedServices from './AssignedServices';
import AssignedPackages from './AssignedPackages';
import { useSelector } from 'react-redux';

const BillingServicesPackagesModal = ({ open, close, pType }) => {
  const { billServicePackagesList } = useSelector((state) => state.AppointmentSlice);
  // const isAllow =
  //   billServicePackagesList?.data?.length !== 0 &&
  //   (billServicePackagesList?.allow_service || billServicePackagesList?.allow_package);
  // const isData = billServicePackagesList?.data?.length !== 0;

  const [tabvalue, setTabValue] = useState(pType === 'Cash' ? 0 : 2);

  // useEffect(() => {
  //   if (pType === 'Cash') {
  //     setTabValue('0');
  //   } else {
  //     setTabValue('2');
  //   }
  // }, []);

  const handleChange = (_, newValue) => {
    setTabValue(newValue);
  };

  return (
    <MuiSideModal open={open} close={close} title="services & packages">
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={tabvalue} onChange={handleChange} aria-label="basic tabs example">
          <Tab disabled={pType !== 'Cash'} label="assigned services" {...a11yProps(0)} />
          <Tab disabled={pType !== 'Cash'} label="assigned packages" {...a11yProps(1)} />
          {billServicePackagesList?.allow_service && <Tab label="services" {...a11yProps(2)} />}
          {billServicePackagesList?.allow_package && <Tab label="packages" {...a11yProps(3)} />}
        </Tabs>
      </Box>

      {pType === 'Cash' && (
        <TabPanel value={tabvalue} index={0}>
          <AssignedServices tabvalue={0} />
        </TabPanel>
      )}
      {pType === 'Cash' && (
        <TabPanel value={tabvalue} index={1}>
          <AssignedPackages tabvalue={1} />
        </TabPanel>
      )}
      {billServicePackagesList?.allow_service && (
        <TabPanel value={tabvalue} index={2}>
          <AllServices tabvalue={2} />
        </TabPanel>
      )}
      {billServicePackagesList?.allow_package && (
        <TabPanel value={tabvalue} index={3}>
          <AllPackages tabvalue={3} />
        </TabPanel>
      )}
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
