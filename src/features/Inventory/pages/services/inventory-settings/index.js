import { Grid, Tab, Tabs, Box } from '@mui/material';
import { t } from 'i18next';
import React, { useState } from 'react';

import { useParams } from 'react-router-dom';
import GoBack from '../../../../../components/ui/GoBack';

import { HeadTitle, TitleWrapper, boxWrapper, tabBox } from '../../../../../services/shared/sharedStyle';

import { TabPanel } from 'src/components/ui/TabPanel';
import InventoryAccountSetting from './InventoryAccountSettings';

// import UserDetails from './UserDetails';
// import UserAccountSettings from './UserAccountSettings';
// import ContactAndAddress from './ContactAndAddress'; 
// import Tax from './Tax';
// import SalesTeam from './SalesTeam';
// import Settings from './Settings';

const InventorySetting = () => {
  const [value, setValue] = useState(0);
  const { id } = useParams();

  const tabs = [
    {
      Tab: <Tab label="Account Settings" value={0} />,
      TabPanel: <InventoryAccountSetting />,
    },
    // {
    //   Tab: <Tab label="Details" value={0} />,
    //   TabPanel: <UserDetails />,
    // },
    // {
    //   Tab: <Tab label="Account Settings" disabled={!id} value={1} />,
    //   TabPanel: <UserAccountSettings />,
    // },
    // {
    //   Tab: <Tab label="Contact And Address" disabled={!id} value={2} />,
    //   TabPanel: <ContactAndAddress />,
    // },
    // {
    //   Tab: <Tab label="Tax" value={3} disabled={!id} />,
    //   TabPanel: <Tax />,
    // },

    // {
    //   Tab: <Tab label="Sales Team" value={4} disabled={!id} />,
    //   TabPanel: <SalesTeam />,
    // },
    // {
    //   Tab: <Tab label="Settings" value={5} disabled={!id} />,
    //   TabPanel: <Settings />,
    // },
    // {
    //   Tab: <Tab label="General Ladger" value={5} disabled={!id} />,
    //   TabPanel: <Box sx={boxWrapper}>Coming Soon</Box>,
    // },
  ];

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  return (
    <>
      <Grid item xs={12}>
        <TitleWrapper>
          <HeadTitle>
            <GoBack to="/services" />
            {t('Inventory Setting')}
          </HeadTitle>
        </TitleWrapper>
      </Grid>

      <Box sx={boxWrapper}>
        <Box sx={tabBox}>
          <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
            {tabs.length > 0 && tabs.map((v) => v.Tab)}
          </Tabs>
        </Box>

        <Grid marginTop container spacing={2}>
          <Grid item xs={12}>
            {tabs.length > 0 &&
              tabs.map((v, i) => (
                <TabPanel value={value} index={i}>
                  {v.TabPanel}
                </TabPanel>
              ))}
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default InventorySetting;
