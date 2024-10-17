import React from 'react';
import { useState } from 'react';
import { Box, useMediaQuery } from '@mui/material';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import ResponsiveLayout from 'src/components/ui/SubModuleLayout/ResponsiveLayout';
// import AppointmentStatusMain from './notifications';
// import ServiceTypeMain from './service-type';
// import AppointmentTypeMain from './appointment-type';
import SubModuleResMenu from 'src/components/ui/SubModuleLayout/SubModuleResMenu';
import { t } from 'i18next';
import AppointmentEmailSettingsMain from './appointment/AppointmentEmailSettingsMain';

const EmailSettingsMain = () => {
  const MQ900 = useMediaQuery('(max-width:900px)');

  const [tabIndex, setTabIndex] = useState(0);

  const tabs = [
    {
      label: 'Appointment',
      content: <AppointmentEmailSettingsMain />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      label: 'Patients',
      content: <AppointmentEmailSettingsMain />,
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
          {t('email')}
          <Box ml={'auto'}>{MQ900 && <SubModuleResMenu {...{ tabs, tabIndex, setTabIndex }} />}</Box>
        </HeadTitle>
      </TitleWrapper>
      <ResponsiveLayout {...{ tabs, tabIndex, setTabIndex, isHideLeftBar: MQ900 }} />
    </>
  );
};

export default EmailSettingsMain;
