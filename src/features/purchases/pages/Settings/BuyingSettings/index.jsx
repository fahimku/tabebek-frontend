import React, { useState } from 'react';
import { t } from 'i18next';
import { useParams } from 'react-router-dom';
import { Box, Grid, Tab, Tabs } from '@mui/material';
import { HeadTitle, TitleWrapper, boxWrapper, tabBox } from 'src/services/shared/sharedStyle';

import GoBack from 'src/components/ui/GoBack';
import { TabPanel } from 'src/components/ui/TabPanel';
import NamingAndPrice from './NamingAndPrice';
import TransactionSettings from './TransactionSettings';
import SubcontractingSettings from './SubcontractingSettings';

const BuyingSettings = () => {
  const { id } = useParams();

  const [valueTab, setValueTab] = useState(0);

  const tabs = [
    {
      Tab: <Tab label="Naming Series and Price Defaults" value={0} />,
      TabPanel: <NamingAndPrice />,
    },
    {
      Tab: <Tab label="Transaction Settings" value={1} />,
      TabPanel: <TransactionSettings />,
    },
    {
      Tab: <Tab label="Subcontracting Settings" value={2} />,
      TabPanel: <SubcontractingSettings />,
    },

  ];

  const handleChange = (_, newValue) => {
    setValueTab(newValue);
  };

  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/buying" />
          {t('Settings')}
        </HeadTitle>
      </TitleWrapper>
      <Box sx={boxWrapper}>
        <Box sx={tabBox}>
          <Tabs value={valueTab} onChange={handleChange} aria-label="basic tabs example">
            {tabs.length > 0 && tabs.map((v) => v.Tab)}
          </Tabs>
        </Box>

        <Grid marginTop container spacing={2}>
          <Grid item xs={12}>
            {tabs.length > 0 &&
              tabs.map((v, i) => (
                <TabPanel value={valueTab} index={i}>
                  {v.TabPanel}
                </TabPanel>
              ))}
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default BuyingSettings;
