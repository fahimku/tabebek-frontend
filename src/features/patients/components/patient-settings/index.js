import { useEffect, useState } from 'react';
import { t } from 'i18next';
import { Box, useMediaQuery } from '@mui/material';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import PortalSettings from './component/PortalSettings';
import SubModuleResMenu from 'src/components/ui/SubModuleLayout/SubModuleResMenu';
import ResponsiveLayout from 'src/components/ui/SubModuleLayout/ResponsiveLayout';
import ApplicationSettings from './component/ApplicationSettings';
import CredienticalSettings from './component/CredienticalSettings';
import OtherSettings from './component/OtherSettings';
import { useSelector } from 'react-redux';

const PatientSettings = () => {
  const { patientSettings } = useSelector((state) => state.PatientSlice);

  const MQ900 = useMediaQuery('max-width:900px');
  const [tabIndex, setTabIndex] = useState(0);

  // Define tabs dynamically based on patientSettings.is_access_active
  const tabs = [
    {
      isDisabled: false,
      label: t('Patient Portal'),
      content: <PortalSettings />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      isDisabled: false,
      label: t('Application'),
      content: <ApplicationSettings />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    ...(patientSettings?.is_active_access
      ? [
          {
            isDisabled: false,
            label: t('Credential'),
            content: <CredienticalSettings />,
            handleTabChange: (e, index) => {
              setTabIndex(index);
            },
          },
        ]
      : []),
    {
      isDisabled: false,
      label: t('Others'),
      content: <OtherSettings />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
  ];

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

export default PatientSettings;
