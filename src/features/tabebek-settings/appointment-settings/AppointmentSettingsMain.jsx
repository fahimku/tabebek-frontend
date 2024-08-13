import React from 'react';
import { useState } from 'react';
import { Box, Grid, List, ListItem, ListItemButton, ListItemIcon, ListItemText } from '@mui/material';
import { t } from 'i18next';
import SignLanguageIcon from '@mui/icons-material/SignLanguage';
import RoomPreferencesIcon from '@mui/icons-material/RoomPreferences';
import TabebekSettingSideDrawer from '../tabebek-setting-drawer/TabebekSettingSideDrawer';
import DrawerList from '../tabebek-setting-drawer/DrawerList';
import { reportTableWrapper } from 'src/features/reports/components/insuranceCompanyReports/tawuniya-report/TawuniyaReport';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import AppointmentReminderMain from './appointment-reminders-settings/AppointmentReminderMain';
import { ListSideBarStyle, ListSimpleStyle } from '../styles';
import { useLocation } from 'react-router-dom';
import ApptConfirmationSettingMain from './appt-confirmation-settings/ApptConfirmationSettingMain';
import { useDispatch } from 'react-redux';
import { handleApptFormType } from './config/ApptSettingSlice';

const MenuList = [
  {
    id: '#confirmation',
    name: t('Confirmation'),
    icon: <SignLanguageIcon />,
  },
  // {
  //   id: '#reminder',
  //   name: t('Reminders'),
  //   icon: <RoomPreferencesIcon />,
  // },
];

const ApptMenu = ({ active, handleClick, isSideBar }) => {
  return (
    <List>
      {MenuList?.map((item) => (
        <ListItem disablePadding key={item?.id}>
          {isSideBar ? (
            <ListSideBarStyle selected={item?.id === active} onClick={() => handleClick(item?.id)}>
              <ListItemIcon>{item?.icon}</ListItemIcon>
              <ListItemText primary={item?.name} />
            </ListSideBarStyle>
          ) : (
            <ListSimpleStyle selected={item?.id === active} onClick={() => handleClick(item?.id)}>
              <ListItemIcon>{item?.icon}</ListItemIcon>
              <ListItemText primary={item?.name} />
            </ListSimpleStyle>
          )}
        </ListItem>
      ))}
    </List>
  );
};

const AppointmentSettingsMain = () => {
  const dispatch = useDispatch();
  const { hash } = useLocation();
  // console.log(hash);

  const [active, setActive] = useState('#confirmation');

  const handleClick = (newValue) => {
    setActive(newValue);
    dispatch(handleApptFormType(''));
  };

  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/tabebek-settings" />
          Appointment
        </HeadTitle>
      </TitleWrapper>
      <Grid container spacing={2} marginTop={0}>
        <Grid item xs={12} display={{ xs: 'block', lg: 'none' }}>
          <TabebekSettingSideDrawer>
            <ApptMenu active={active} handleClick={handleClick} isSideBar={true} />
          </TabebekSettingSideDrawer>
        </Grid>
        <Grid item xs={12} md={3} display={{ xs: 'none', lg: 'block' }}>
          <Box sx={reportTableWrapper}>
            <ApptMenu active={active} handleClick={handleClick} isSideBar={false} />
          </Box>
        </Grid>
        <Grid item xs={12} lg={9}>
          <Box sx={reportTableWrapper}>
            {active === '#confirmation' && <ApptConfirmationSettingMain />}
            {active === '#reminder' && <AppointmentReminderMain />}
          </Box>
        </Grid>
      </Grid>
    </>
  );
};

export default AppointmentSettingsMain;
