import React, { useState } from 'react';
import { Box, Tab, Tabs } from '@mui/material';
import { TabPanel } from 'src/components/ui/TabPanel';
import { tabBox } from 'src/services/shared/sharedStyle';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import { t } from 'i18next';
import InsCNAllServices from './InsCNAllServices';

const SalesCNSideModal = ({ open, close, watch }) => {
  const [value, setValue] = useState(0);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  return (
    <MuiSideModal open={open} close={close} title="services">
      <Box sx={tabBox}>
        <Tabs value={value} onChange={handleChange} aria-label="services">
          <Tab label={t('insurance_services')} value={0} />
          {/* <Tab label={t('insurance_packages')} value={1} /> */}
        </Tabs>
      </Box>
      <TabPanel index={0} value={value}>
        <InsCNAllServices pWatch={watch} />
      </TabPanel>
      {/* <TabPanel index={1} value={value}>
        <InsSOAllPackages />
      </TabPanel> */}
    </MuiSideModal>
  );
};

export default SalesCNSideModal;
