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
import { t } from 'i18next';

const BillingServicesPackagesModal = ({ open, close, pType, isAdded }) => {
  const { billAssignServicesList } = useSelector((state) => state.AppointmentSlice);
  // console.log(billAssignServicesList);

  const [value, setValue] = useState(0);

  useEffect(() => {
    if (pType !== 'Cash' && billAssignServicesList?.allow_service && billAssignServicesList?.allow_package) {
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
          {pType === 'Cash' && <Tab label={t('assigned_services')} value={0} />}
          {pType === 'Cash' && <Tab label={t('assigned_packages')} value={1} />}
          {billAssignServicesList?.allow_service && <Tab label={t('services')} value={2} />}
          {billAssignServicesList?.allow_package && <Tab label={t('packages')} value={3} />}
        </Tabs>
      </Box>
      <TabPanel index={0} value={value}>
        <AssignedServices isAdded={isAdded} />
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

{
  /* <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={tabvalue} onChange={handleChange} aria-label="basic tabs example">
          <Tab disabled={pType !== 'Cash'} label="assigned services" {...a11yProps(0)} />
          <Tab disabled={pType !== 'Cash'} label="assigned packages" {...a11yProps(1)} />
          {billAssignServicesList?.allow_service && <Tab label="services" {...a11yProps(2)} />}
          {billAssignServicesList?.allow_package && <Tab label="packages" {...a11yProps(3)} />}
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
      {billAssignServicesList?.allow_service && (
        <TabPanel value={tabvalue} index={2}>
          <AllServices tabvalue={2} />
        </TabPanel>
      )}
      {billAssignServicesList?.allow_package && (
        <TabPanel value={tabvalue} index={3}>
          <AllPackages tabvalue={3} />
        </TabPanel>
      )} */
}
