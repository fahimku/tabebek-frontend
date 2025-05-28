import React, { useState } from 'react';
import { Box, Grid, Tab, Tabs } from '@mui/material';
import { TabPanel } from 'src/components/ui/TabPanel';
import { tabBox } from 'src/services/shared/sharedStyle';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import { t } from 'i18next';
import UserAllServices from './UserAllServices';
import UserAllPackages from './UserAllPackages';

const UserItemsSideModal = ({ open, close, mainArrIndex }) => {
  const [value, setValue] = useState(0);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  const tabs = [
    {
      label: t('services'),
      TabPanel: <UserAllServices mainArrIndex={mainArrIndex} />,
      isShow: true,
    },
    {
      label: t('packages'),
      TabPanel: <UserAllPackages mainArrIndex={mainArrIndex} />,
      isShow: true,
    },
  ];

  return (
    <MuiSideModal open={open} close={close} title={t('Items')}>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <Box sx={tabBox}>
            <Tabs value={value} onChange={handleChange} aria-label="s_p">
              {tabs
                ?.filter((j) => j?.isShow)
                ?.map((v, i) => (
                  <Tab label={v?.label} value={i} />
                ))}
            </Tabs>
          </Box>
        </Grid>
        <Grid item xs={12}>
          {tabs
            ?.filter((j) => j?.isShow)
            ?.map((v, i) => (
              <TabPanel value={value} index={i}>
                {v?.TabPanel}
              </TabPanel>
            ))}
        </Grid>
      </Grid>
    </MuiSideModal>
  );
};

export default UserItemsSideModal;
