import React, { useState } from 'react';
import { Box, Tab, Tabs } from '@mui/material';
import { TabPanel } from 'src/components/ui/TabPanel';
import SOAllServices from './SOAllServices';
import SOAllPackages from './SOAllPackages';
import SOAssignedServices from './SOAssignedServices';
import SOAssignedPackages from './SOAssignedPackages';
import { useSelector } from 'react-redux';
import { tabBox } from 'src/services/shared/sharedStyle';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import { t } from 'i18next';

const ServiceOrderSideModal = ({ open, close, doctorList, mainArrIndex = 0 }) => {
  const { billAssignServicesList } = useSelector((state) => state.AppointmentSlice);

  const [value, setValue] = useState(0);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  const tabs = [
    {
      label: t('assigned_services'),
      TabPanel: <SOAssignedServices valueChange={setValue} doctorList={doctorList} mainArrIndex={mainArrIndex} />,
      isShow: true,
    },
    {
      label: t('assigned_packages'),
      TabPanel: <SOAssignedPackages doctorList={doctorList} mainArrIndex={mainArrIndex} />,
      isShow: true,
    },
    {
      label: t('services'),
      TabPanel: <SOAllServices doctorList={doctorList} mainArrIndex={mainArrIndex} />,
      isShow: billAssignServicesList?.allow_service,
    },
    {
      label: t('packages'),
      TabPanel: <SOAllPackages doctorList={doctorList} mainArrIndex={mainArrIndex} />,
      isShow: billAssignServicesList?.allow_package,
    },
  ];

  return (
    <MuiSideModal open={open} close={close} title={t('services_packages')}>
      <Box sx={tabBox}>
        <Tabs value={value} onChange={handleChange} aria-label="basic-tabs-patient">
          {tabs?.map((v, i) => v?.isShow && <Tab label={v?.label} value={i} />)}
        </Tabs>
      </Box>

      {tabs?.map(
        (v, i) =>
          v?.isShow && (
            <TabPanel value={value} index={i}>
              {v?.TabPanel}
            </TabPanel>
          )
      )}
    </MuiSideModal>
  );
};

export default ServiceOrderSideModal;
