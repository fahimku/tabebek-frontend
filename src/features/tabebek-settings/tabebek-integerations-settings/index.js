import { Box, useMediaQuery } from '@mui/material';
import { useState } from 'react';
import ZATCAIntegerations from './ZATCA/ZATCAIntegerations';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import SubModuleResMenu from 'src/components/ui/SubModuleLayout/SubModuleResMenu';
import ResponsiveLayout from 'src/components/ui/SubModuleLayout/ResponsiveLayout';
import { t } from 'i18next';
import MsegatGatewayIntegerations from './MsegatGateway/MsegatGatewayIntegerations';
import RespondAIIntegerations from './RespondAI/RespondAIIntegerations';
import NphiesIntegration from './Nphies/NphiesIntegration';

const TabebekIntegerationsSettingsMain = () => {
  const MQ900 = useMediaQuery('(max-width:900px)');
  const [tabIndex, setTabIndex] = useState(0);
  const tabs = [
    {
      label: t('zatca'),
      content: <ZATCAIntegerations />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      label: t('Msegat Gateway'),
      content: <MsegatGatewayIntegerations />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      label: t('Respond AI'),
      content: <RespondAIIntegerations />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      label: t('Nphies'),
      content: <NphiesIntegration />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    // {
    //   label: t('respond.io'),
    //   content: <ZATCAIntegerations />,
    //   handleTabChange: (e, index) => {
    //     setTabIndex(index);
    //   },
    // },
  ];
  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/tabebek-settings" /> {t('integrations')}
          <Box ml={'auto'}>{MQ900 && <SubModuleResMenu {...{ tabs, tabIndex, setTabIndex }} />}</Box>
        </HeadTitle>
      </TitleWrapper>
      <ResponsiveLayout {...{ tabs, tabIndex, setTabIndex, isHideLeftBar: MQ900 }} />
    </>
  );
};

export default TabebekIntegerationsSettingsMain;
