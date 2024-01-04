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

const BillingServicesPackagesModal = ({ open, close, pType }) => {
  const { billServicePackagesList } = useSelector((state) => state.AppointmentSlice);
  // console.log(billServicePackagesList);

  const [value, setValue] = useState(0);

  useEffect(() => {
    if (pType === 'Cash' && !billServicePackagesList?.allow_service && !billServicePackagesList?.allow_package) {
      setValue(2);
    }
  }, [billServicePackagesList]);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  const tabs = [
    {
      label: 'assigned services',
      TabPanel: <AssignedServices />,
      isShow: pType === 'Cash',
    },
    {
      label: 'assigned packages',
      TabPanel: <AssignedPackages />,
      isShow: pType === 'Cash',
    },
    {
      label: 'services',
      TabPanel: <AllServices />,
      isShow: billServicePackagesList?.allow_service,
    },
    {
      label: 'packages',
      TabPanel: <AllPackages />,
      isShow: billServicePackagesList?.allow_package,
    },
  ];

  return (
    <MuiSideModal open={open} close={close} title="services & packages">
      <Box sx={tabBox}>
        <Tabs value={value} onChange={handleChange} aria-label="services & packages">
          {tabs?.map((v, i) => (
            <Tab
              label={v?.label}
              sx={{
                display: v?.isShow ? 'block' : 'none',
              }}
              value={i}
            />
          ))}
        </Tabs>
      </Box>
      {tabs?.map((v, i) => (
        <TabPanel
          sx={{
            display: v?.isShow ? 'block' : 'none',
          }}
          value={value}
          index={i}
        >
          {v.TabPanel}
        </TabPanel>
      ))}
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
      )} */
}
