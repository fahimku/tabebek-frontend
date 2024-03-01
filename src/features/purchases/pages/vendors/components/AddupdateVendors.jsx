import React, { useState } from 'react';
import { t } from 'i18next';
import { useParams } from 'react-router-dom';
import { Box, Grid, Tab, Tabs } from '@mui/material';
import { HeadTitle, TitleWrapper, boxWrapper, tabBox } from '../../../../../services/shared/sharedStyle';

import GoBack from 'src/components/ui/GoBack';
import { TabPanel } from 'src/components/ui/TabPanel';
import VendorDetails from './Details';
import Tax from './Tax';
import ContactAndAddress from './ContactAndAddress';
import Accounting from './Accounting';
import Settings from './Settings';

const AddupdateVendors = () => {
  const { id } = useParams();

  const [valueTab, setValueTab] = useState(0);

  const tabs = [
    {
      Tab: <Tab label="Details" value={0} />,
      TabPanel: <VendorDetails />,
    },
    {
      Tab: <Tab label="Tax" value={1} />,
      TabPanel: <Tax />,
    },
    {
      Tab: <Tab label="Contact & Address" value={2} />,
      TabPanel: <ContactAndAddress />,
    },
    {
      Tab: <Tab label="Accounting" value={3} />,
      TabPanel: <Accounting />,
    },
    {
      Tab: <Tab label="Settings" value={4} />,
      TabPanel: <Settings />,
    },
  ];

  const handleChange = (_, newValue) => {
    setValueTab(newValue);
  };

  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/vendors" />
          {id ? t('update vendor') : t('add vendor')}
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

export default AddupdateVendors;
