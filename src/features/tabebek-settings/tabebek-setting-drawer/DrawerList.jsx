import React from 'react';
import { t } from 'i18next';
import { List, ListItem, ListItemButton, ListItemIcon, ListItemText } from '@mui/material';
import RoomPreferencesIcon from '@mui/icons-material/RoomPreferences';
import SettingsBrightnessIcon from '@mui/icons-material/SettingsBrightness';
import SettingsAccessibilityIcon from '@mui/icons-material/SettingsAccessibility';
import ManageAccountsIcon from '@mui/icons-material/ManageAccounts';
import SignLanguageIcon from '@mui/icons-material/SignLanguage';

const DrawerList = ({ active, handleClick }) => {
  const MenuList = [
    {
      id: 0,
      name: t('Confirmation'),
      icon: <SignLanguageIcon />,
    },
    {
      id: 1,
      name: t('Reminders'),
      icon: <RoomPreferencesIcon />,
    },
  ];

  return (
    <List>
      {MenuList?.map((item) => (
        <ListItem disablePadding key={item?.id}>
          <ListItemButton
            selected={item?.id === active}
            sx={{
              paddingLeft: '4px',
              paddingRight: '4px',
              paddingTop: '8px',
              paddingBottom: '8px',
              borderRadius: '25px',
              backgroundColor: item?.id === active ? `#0e90a90a !important` : '#fff',
              color: (t) => (item?.id === active ? `${t.palette.primary.main} !important` : ''),
              borderLeft: (t) =>
                item?.id === active
                  ? `2px solid ${t.palette.primary.main} !important`
                  : `2px solid ${t.palette.common.white} !important`,
              '&:hover': {
                borderLeft: (t) => `2px solid ${t.palette.primary.main} !important`,
                backgroundColor: '#0e90a90a',
              },
              '.MuiListItemIcon-root': {
                minWidth: '35px',
                svg: {
                  fontSize: '20px',
                },
              },
            }}
            onClick={() => handleClick(item?.id)}
          >
            <ListItemIcon>{item?.icon}</ListItemIcon>
            <ListItemText primary={item?.name} />
          </ListItemButton>
        </ListItem>
      ))}
    </List>
  );
};

export default DrawerList;
