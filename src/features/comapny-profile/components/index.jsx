import React, { useState } from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import { boxWrapper, HeadTitle, tabBox, TitleWrapper } from 'src/services/shared/sharedStyle';
import { TabPanel } from 'src/components/ui/TabPanel';

import { t } from 'i18next';
import Profile from './Profile';
import SocialMedia from './SocialMedia';
import GoBack from 'src/components/ui/GoBack';

const CompanyProfileMain = () => {
  const [value, setValue] = useState(0);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  const tabs = [
    {
      label: t('details'),
      TabPanel: <Profile />,
      isShow: true,
    },
    {
      label: t('social_media'),
      TabPanel: <SocialMedia />,
      isShow: true,
    },
  ];

  return (
    <>
      <Box>
        <TitleWrapper>
          <GoBack to="/company" />
          <HeadTitle>{t('profile')}</HeadTitle>
        </TitleWrapper>
      </Box>
      <Box sx={boxWrapper}>
        <Box sx={tabBox}>
          <Tabs value={value} onChange={handleChange} aria-label="service order">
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
      </Box>
    </>
  );
};

export default CompanyProfileMain;
