import React from 'react';
import { useState } from 'react';
import { Box, Grid, List, ListItem, ListItemButton, ListItemIcon, ListItemText, useMediaQuery } from '@mui/material';
import { t } from 'i18next';
import SignLanguageIcon from '@mui/icons-material/SignLanguage';
import RoomPreferencesIcon from '@mui/icons-material/RoomPreferences';
import TabebekSettingSideDrawer from '../tabebek-setting-drawer/TabebekSettingSideDrawer';
import DrawerList from '../tabebek-setting-drawer/DrawerList';
import { reportTableWrapper } from 'src/features/reports/components/insuranceCompanyReports/tawuniya-report/TawuniyaReport';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
// import AppointmentReminderMain from './appointment-reminders-settings/AppointmentReminderMain';
import { ListSideBarStyle, ListSimpleStyle } from '../styles';
import { useLocation } from 'react-router-dom';
// import ApptConfirmationSettingMain from './appt-confirmation-settings/ApptConfirmationSettingMain';
import { useDispatch } from 'react-redux';
// import { handleApptFormType } from './config/ApptSettingSlice';
import ResponsiveLayout from 'src/components/ui/SubModuleLayout/ResponsiveLayout';
import AppointmentStatusMain from './appointment-status';
import ServiceTypeMain from './service-type';
import AppointmentTypeMain from './appointment-type';
import SubModuleResMenu from 'src/components/ui/SubModuleLayout/SubModuleResMenu';

const MenuList = [
  {
    id: '#confirmation',
    name: t('Confirmation'),
    icon: <SignLanguageIcon />,
  },
  {
    id: '#reminder',
    name: t('Reminders'),
    icon: <RoomPreferencesIcon />,
  },
];

const AppointmentGenSettingsMain = () => {
  const MQ900 = useMediaQuery('(max-width:900px)');

  const [tabIndex, setTabIndex] = useState(0);

  const tabs = [
    {
      label: 'Appointment Status',
      content: <AppointmentStatusMain />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      label: 'Appointment Type',
      content: <AppointmentTypeMain />,
      handleTabChange: (e, index) => {
        setTabIndex(index);
      },
    },
    {
      label: 'Service Type',
      content: <ServiceTypeMain />,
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
          Appointment General Settings
          <Box ml={'auto'}>{MQ900 && <SubModuleResMenu {...{ tabs, tabIndex, setTabIndex }} />}</Box>
        </HeadTitle>
      </TitleWrapper>
      <ResponsiveLayout {...{ tabs, tabIndex, setTabIndex, isHideLeftBar: MQ900 }} />
    </>
  );
};

export default AppointmentGenSettingsMain;
