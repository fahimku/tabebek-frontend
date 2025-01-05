import React, {  useState } from 'react';
import { Box,useMediaQuery } from '@mui/material';
import { t } from 'i18next';
import { HeadTitle, TitleWrapper } from '../../../../services/shared/sharedStyle';
import SubModuleResMenu from 'src/components/ui/SubModuleLayout/SubModuleResMenu';
import ResponsiveLayout from 'src/components/ui/SubModuleLayout/ResponsiveLayout';
import QuickSettings from './Quick Settings/QuickSettings';

const UpdateSettingsUser = () => {
  

  const MQ900 = useMediaQuery('max-width:900px');
  const [tabIndex, setTabIndex] = useState(0);

  const tabs = [
    {
      isDisabled: false,
      label: t("Settings"),
      content: <QuickSettings /> ,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    }
  ]
  
  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <Box ml={'auto'}>{MQ900 && <SubModuleResMenu {...{ tabs, tabIndex, setTabIndex }} />}</Box>
        </HeadTitle>
      </TitleWrapper>
      <ResponsiveLayout {...{ tabs, tabIndex, setTabIndex, isHideLeftBar: MQ900 }} />
      
    </>
  );
};

export default UpdateSettingsUser;
