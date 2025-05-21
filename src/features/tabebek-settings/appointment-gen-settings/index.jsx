import React from 'react';
import { useState } from 'react';
import { Box, useMediaQuery } from '@mui/material';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import ResponsiveLayout from 'src/components/ui/SubModuleLayout/ResponsiveLayout';
import AppointmentStatusMain from './appointment-status';
import ServiceTypeMain from './service-type';
import SubServiceTypeMain from './sub-service-type';
import AppointmentTypeMain from './appointment-type';
import SubModuleResMenu from 'src/components/ui/SubModuleLayout/SubModuleResMenu';
import { t } from 'i18next';

const AppointmentGenSettingsMain = () => {
  const MQ900 = useMediaQuery('(max-width:900px)');

  const [tabIndex, setTabIndex] = useState(0);

  const tabs = [
    {
      label: t('appointment_status'),
      content: <AppointmentStatusMain />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      label: t('appointment_type'),
      content: <AppointmentTypeMain />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      label: t('service_type'),
      content: <ServiceTypeMain />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      label: t('sub_service_type'),
      content: <SubServiceTypeMain />,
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
          {t('appointment_general_settings')}
          <Box ml={'auto'}>{MQ900 && <SubModuleResMenu {...{ tabs, tabIndex, setTabIndex }} />}</Box>
        </HeadTitle>
      </TitleWrapper>
      <ResponsiveLayout {...{ tabs, tabIndex, setTabIndex, isHideLeftBar: MQ900 }} />
    </>
  );
};

export default AppointmentGenSettingsMain;
