import { Grid, Tab, Tabs, Box } from '@mui/material';
import { t } from 'i18next';
import React, { useState } from 'react';

import GoBack from 'src/components/ui/GoBack';

import { HeadTitle, TitleWrapper, boxWrapper, tabBox } from 'src/services/shared/sharedStyle';

import { TabPanel } from 'src/components/ui/TabPanel';

import CompanyDetails from './CompanyDetails';
import { useParams } from 'react-router-dom';
// import UserAccountSettings from './UserAccountSettings';
// import ContactAndAddress from './ContactAndAddress';
// import Tax from './Tax';
// import SalesTeam from './SalesTeam';
// import Settings from './Settings';

const AddUpdatePayer = () => {
  const [value, setValue] = useState(0);

  const { id } = useParams();
  const tabs = [
    {
      Tab: <Tab label="Details" value={0} />,
      TabPanel: <CompanyDetails />,
    },
  ];

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  return (
    <>
      <Grid item xs={12}>
        <TitleWrapper>
          <HeadTitle>
            <GoBack to="/payers" />
            {t(id ? 'Update Payer' : 'Add Payer')}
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

export default AddUpdatePayer;
