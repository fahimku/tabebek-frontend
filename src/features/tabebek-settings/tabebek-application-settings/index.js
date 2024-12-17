import React from 'react';
import { useState } from 'react';
import { Box, useMediaQuery } from '@mui/material';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import ResponsiveLayout from 'src/components/ui/SubModuleLayout/ResponsiveLayout';
import SubModuleResMenu from 'src/components/ui/SubModuleLayout/SubModuleResMenu';
import SplashScreenMain from './splash-screen';
import OnBoardingMain from './on-boarding';
import AskTabebekMain from './ask-tabebek';
import AdvertisementMain from './advertisement';
import { t } from 'i18next';

const TabebekApplicationNotificationMain = () => {
  const MQ900 = useMediaQuery('(max-width:900px)');

  const [tabIndex, setTabIndex] = useState(0);

  const tabs = [
    {
      label: t('splash_screen'),
      content: <SplashScreenMain />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      label: t('on_boarding'),
      content: <OnBoardingMain />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      label: t('ask_tabebek'),
      content: <AskTabebekMain />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      label: t('advertisement'),
      content: <AdvertisementMain />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
  ];

  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/tabebek-settings" />
          {t('application_settings')}
          <Box ml={'auto'}>{MQ900 && <SubModuleResMenu {...{ tabs, tabIndex, setTabIndex }} />}</Box>
        </HeadTitle>
      </TitleWrapper>
      <ResponsiveLayout {...{ tabs, tabIndex, setTabIndex, isHideLeftBar: MQ900 }} />
    </>
  );
};

export default TabebekApplicationNotificationMain;
