import { Box, useMediaQuery } from '@mui/material';
import { useState } from 'react';
import ZATCAIntegerations from './ZATCA/ZATCAIntegerations';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import SubModuleResMenu from 'src/components/ui/SubModuleLayout/SubModuleResMenu';
import ResponsiveLayout from 'src/components/ui/SubModuleLayout/ResponsiveLayout';

const TabebekIntegerationsSettingsMain = () => {
  const MQ900 = useMediaQuery('(max-width:900px)');
  const [tabIndex, setTabIndex] = useState(0);
  const tabs = [
    {
      label: 'ZATCA Integerations',
      content: <ZATCAIntegerations />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
  ];
  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/tabebek-settings" /> Tabebek Integerations Settings
          <Box ml={'auto'}>{MQ900 && <SubModuleResMenu {...{ tabs, tabIndex, setTabIndex }} />}</Box>
        </HeadTitle>
      </TitleWrapper>
      <ResponsiveLayout {...{ tabs, tabIndex, setTabIndex, isHideLeftBar: MQ900 }} />
    </>
  );
};

export default TabebekIntegerationsSettingsMain;
