import { Box, useMediaQuery } from '@mui/material';
import { useState } from 'react';
import SplashScreenMain from './splash-screen';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import SubModuleResMenu from 'src/components/ui/SubModuleLayout/SubModuleResMenu';
import ResponsiveLayout from 'src/components/ui/SubModuleLayout/ResponsiveLayout';
import { t } from 'i18next';

const TabebekPortalApplicationNotificationMain = () => {
  const MQ900 = useMediaQuery('(max-width:900px)');
  const [tabIndex, setTabIndex] = useState(0);
  const tabs = [
    {
      label: t("splash_screen"),
      content: <SplashScreenMain />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    //   {
    //     label: 'On Boarding',
    //     content: <OnBoardingMain />,
    //     handleTabChange: (e, index) => {
    //       setTabIndex(index);
    //     },
    //   },
    //   {
    //     label: 'Ask Tabebek',
    //     content: <AskTabebekMain />,
    //     handleTabChange: (e, index) => {
    //       setTabIndex(index);
    //     },
    //   },
    //   {
    //     label: 'Advertisement',
    //     content: <AdvertisementMain />,
    //     handleTabChange: (e, index) => {
    //       setTabIndex(index);
    //     },
    //   },
  ];
  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/tabebek-settings" /> {t("tabebek_portal_settings")}
          <Box ml={'auto'}>{MQ900 && <SubModuleResMenu {...{ tabs, tabIndex, setTabIndex }} />}</Box>
        </HeadTitle>
      </TitleWrapper>
      <ResponsiveLayout {...{ tabs, tabIndex, setTabIndex, isHideLeftBar: MQ900 }} />
    </>
  );
};

export default TabebekPortalApplicationNotificationMain;
