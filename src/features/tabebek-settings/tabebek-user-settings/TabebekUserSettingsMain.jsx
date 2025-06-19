import { useMediaQuery, Box } from '@mui/material';
import { useState } from 'react';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import SubModuleResMenu from 'src/components/ui/SubModuleLayout/SubModuleResMenu';
import ResponsiveLayout from 'src/components/ui/SubModuleLayout/ResponsiveLayout';
import { t } from 'i18next';
import UserGeneralSettings from './user-general-settings/UserGeneralSettings';

const TabebekUserSettingsMain = () => {
  const MQ900 = useMediaQuery('(max-width:900px)');
  const [tabIndex, setTabIndex] = useState(0);
  const tabs = [
    {
      label: t('General Settings'),
      content: <UserGeneralSettings />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
  ];
  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/tabebek-settings" /> {t('Tabebek User Settings')}
          <Box ml={'auto'}>{MQ900 && <SubModuleResMenu {...{ tabs, tabIndex, setTabIndex }} />}</Box>
        </HeadTitle>
      </TitleWrapper>
      <ResponsiveLayout {...{ tabs, tabIndex, setTabIndex, isHideLeftBar: MQ900 }} />
    </>
  );
};

export default TabebekUserSettingsMain;
