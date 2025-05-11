import React, { useState } from 'react';
import { Box, Tab, Tabs } from '@mui/material';
import { TabPanel } from 'src/components/ui/TabPanel';
import SOAllServices from './SOAllServices';
import SOAllPackages from './SOAllPackages';
import SOProducts from './SOProducts';
import SOAssignedServices from './SOAssignedServices';
import SOAssignedPackages from './SOAssignedPackages';
import { tabBox } from 'src/services/shared/sharedStyle';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import { t } from 'i18next';
import { useSelector } from 'react-redux';

const ServiceOrderSideModal = ({ open, close, doctorList, mainArrIndex = 0 }) => {
  const [value, setValue] = useState(0);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);

  const { service_order_add_product } = roleHasPermissionList;

  const firstItem = doctorList[0]?.staff_id;

  var isSimpleSer = firstItem?.allow_service || true;
  var isSimplePkg = firstItem?.allow_package || true;
  var isAssignSer = firstItem?.allow_assign_service || false;
  var isAssignPkg = firstItem?.allow_assign_package || false;

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  const tabs = [
    {
      label: t('assigned_services'),
      TabPanel: <SOAssignedServices valueChange={setValue} doctorList={doctorList} mainArrIndex={mainArrIndex} />,
      isShow: isAssignSer,
    },
    {
      label: t('assigned_packages'),
      TabPanel: <SOAssignedPackages doctorList={doctorList} mainArrIndex={mainArrIndex} />,
      isShow: isAssignPkg,
    },
    {
      label: t('services'),
      TabPanel: <SOAllServices doctorList={doctorList} mainArrIndex={mainArrIndex} />,
      isShow: isSimpleSer,
    },
    {
      label: t('packages'),
      TabPanel: <SOAllPackages doctorList={doctorList} mainArrIndex={mainArrIndex} />,
      isShow: isSimplePkg,
    },
    {
      label: t('Items'),
      TabPanel: <SOProducts mainArrIndex={mainArrIndex} />,
      isShow: service_order_add_product?.add,
    },
  ];

  return (
    <MuiSideModal open={open} close={close} title={t('services_packages')}>
      <Box sx={tabBox}>
        <Tabs value={value} onChange={handleChange} aria-label="s_p">
          {tabs
            ?.filter((j) => j?.isShow)
            ?.map((v, i) => (
              <Tab label={v?.label} value={i} />
            ))}
        </Tabs>
      </Box>
      {tabs
        ?.filter((j) => j?.isShow)
        ?.map((v, i) => (
          <TabPanel value={value} index={i}>
            {v?.TabPanel}
          </TabPanel>
        ))}
    </MuiSideModal>
  );
};

export default ServiceOrderSideModal;
