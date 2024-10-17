import * as React from 'react';
import Card from '@mui/material/Card';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import { Grid, List, ListItem, ListItemIcon, ListItemText, Typography } from '@mui/material';
import { stathoscop } from 'src/constants/images';
import { useNavigate } from 'react-router-dom';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';

const mainJsonArr = [
  {
    id: 1,
    image: '/assets/images/covers/cover_25.jpg',
    title: 'Business Unit',
    menuList: [
      {
        name: 'Organization',
        to: '/company',
      },
      {
        name: 'Business Unit',
        to: '/business-unit',
      },
      {
        name: 'Users',
        to: '/users',
      },
      {
        name: 'Payment Terms',
        to: '/payment-terms',
      },
      {
        name: 'Reminder Profile',
        to: '/reminder-profile',
      },
    ],
  },
  {
    id: 1,
    image: '/assets/images/covers/cover_26.jpg',
    title: 'Communications',
    menuList: [
      {
        name: 'Email Settings',
        to: '/tabebek-settings/email-settings',
      },
      {
        name: 'SMS Settings',
        to: '/tabebek-settings/sms-settings',
      },
      {
        name: 'Appointment Settings',
        to: '/tabebek-settings/appointments#confirmation',
      },
    ],
  },
  {
    id: 2,
    image: '/assets/images/covers/cover_26.jpg',
    title: 'Notifications',
    menuList: [
      {
        name: 'Portal Notifications',
        to: '/tabebek-settings/notifications/portal',
      },
    ],
  },
  {
    id: 3,
    image: '/assets/images/covers/cover_27.jpg',
    title: 'Appointments',
    menuList: [
      {
        name: 'Gen. Settings',
        to: '/tabebek-settings/appointments-settings',
      },
    ],
  },
  {
    id: 4,
    image: '/assets/images/covers/cover_28.jpg',
    title: t('Patient Settings'),
    menuList: [
      {
        name: 'Notifications',
        to: '/tabebek-settings/patient-settings',
      },
    ],
  },
  {
    id: 5,
    image: '/assets/images/covers/cover_28.jpg',
    title: t('Tabebek Application'),
    menuList: [
      {
        name: 'Splash Screen',
        to: '/tabebek-settings/tabebek-application-settings',
      },
      {
        name: 'On Boarding',
        to: '#',
      },
      {
        name: 'Ask Tabebek',
        to: '#',
      },
    ],
  },
  {
    id: 6,
    image: '/assets/images/covers/cover_28.jpg',
    title: t('Gen. Setting'),
    menuList: [
      {
        name: 'Cancelation Settings',
        to: '/tabebek-settings/general-settings',
      },
    ],
  },
  // {
  //   id: 3,
  //   image: stathoscop,
  //   title: 'Appointments',
  //   menuList: [
  //     {
  //       name: 'Gen. Settings',
  //       to: '',
  //     },
  //   ],
  // },
  // {
  //   id: 4,
  //   image: stathoscop,
  //   title: 'Appointments',
  //   menuList: [
  //     {
  //       name: 'Gen. Settings',
  //       to: '',
  //     },
  //   ],
  // },
  // {
  //   id: 5,
  //   image: stathoscop,
  //   title: 'Appointments',
  //   menuList: [
  //     {
  //       name: 'Gen. Settings',
  //       to: '',
  //     },
  //   ],
  // },
];

const TabebekSettingMain = () => {
  const navigate = useNavigate();
  const handleClick = (selectedItem) => {
    navigate(selectedItem?.to);
  };
  return (
    <>
      <TitleWrapper>
        <HeadTitle>{t('Settings')}</HeadTitle>
      </TitleWrapper>

      <Grid container spacing={2} marginTop>
        {mainJsonArr?.map((item) => (
          <Grid item xs={12} md={4} xl={3} key={item?.id}>
            <Card
              sx={{
                // maxWidth: 345
                height: '25rem',
              }}
            >
              <CardMedia component="img" height="194" image={item?.image} alt={item?.title} />
              <CardContent>
                <Typography
                  variant="h6"
                  component="div"
                  sx={{
                    color: (t) => t.palette.primary.main,
                    fontWeight: '600',
                  }}
                >
                  {item?.title}
                </Typography>
                <List>
                  {item?.menuList?.map((menuItem, index) => (
                    <ListItem
                      disablePadding
                      key={index + 3}
                      sx={{
                        cursor: 'pointer',
                        color: '#FD4E62',
                        '&:hover': {
                          textDecoration: 'underline',
                        },
                        '.MuiListItemIcon-root': {
                          minWidth: '1rem',
                          svg: {
                            width: '8px',
                            color: '#FD4E62',
                          },
                        },
                      }}
                      onClick={() => handleClick(menuItem)}
                    >
                      <ListItemIcon>
                        <FiberManualRecordIcon />
                      </ListItemIcon>
                      <ListItemText primary={menuItem?.name} />
                    </ListItem>
                  ))}
                </List>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </>
  );
};

export default TabebekSettingMain;

export const settingWrapper = {
  boxShadow: '0px 1px 2px rgba(25, 39, 52, .05), 0px 0px 4px rgba(25, 39, 52, .1)',
  borderRadius: '5px',
  padding: '13px',
  backgroundColor: '#fff',
};
