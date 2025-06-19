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

const TabebekSettingMain = () => {
  const navigate = useNavigate();
  const handleClick = (selectedItem) => {
    navigate(selectedItem?.to);
  };

  const mainJsonArr = [
    {
      id: 1,
      image: '/assets/images/covers/cover_36.jpeg',
      title: t('business_unit'),
      menuList: [
        {
          name: t('org'),
          to: '/company',
        },
        {
          name: t('business_unit'),
          to: '/business-unit',
        },
        {
          name: t('users'),
          to: '/users',
        },
        {
          name: t('Roles'),
          to: '/users/roles',
        },
        // {
        //   name: t('reminder_profile'),
        //   to: '/reminder-profile',
        // },
      ],
    },
    {
      id: 1,
      image: '/assets/images/covers/cover_37.jpeg',
      title: t('communications'),
      menuList: [
        {
          name: t('email_settings'),
          to: '/tabebek-settings/email-settings',
        },
        {
          name: t('sms_settings'),
          to: '/tabebek-settings/sms-settings',
        },
      ],
    },
    {
      id: 2,
      image: '/assets/images/covers/cover_31.jpeg',
      title: t('notifications'),
      menuList: [
        {
          name: t('gen_notifications'),
          to: '/tabebek-settings/notifications/portal',
        },
      ],
    },
    {
      id: 3,
      image: '/assets/images/covers/cover_39.jpeg',
      title: t('appointments'),
      menuList: [
        {
          name: t('Appt. Settings'),
          to: '/tabebek-settings/appointments-settings',
        },
        {
          name: t("Online Appt.")
        }
      ],
    },
    {
      id: 5,
      image: '/assets/images/covers/cover_31.jpeg',
      title: t('tabebek_application'),
      menuList: [
        {
          name: t('gen_settings'),
          to: '/tabebek-settings/tabebek-application-settings',
        },
      ],
    },
    {
      id: 6,
      image: '/assets/images/covers/cover_32.jpeg',
      title: t('gen_settings'),
      menuList: [
        {
          name: t('cancelation_settings'),
          to: '/tabebek-settings/general-settings',
        },
      ],
    },
    {
      id: 6,
      image: '/assets/images/covers/cover_38.jpeg',
      title: t('billing'),
      menuList: [
        {
          name: t('gen_settings'),
          to: '#',
        },
      ],
    },
    {
      id: 6,
      image: '/assets/images/covers/cover_34.jpeg',
      title: t('patients'),
      menuList: [
        {
          name: t('gen_settings'),
          to: '/tabebek-settings/patient-portal-settings',
        },
        {
          name: t("Referrals"),
          to: "/tabebek-settings/appointments-referrals"
        }
      ],
    },
    {
      id: 7,
      image: '/assets/images/covers/cover_41.jpeg',
      title: t('users'),
      menuList: [
        {
          name: t('gen_settings'),
          to: '/tabebek-settings/user-portal-settings',
        },
      ],
    },
    {
      id: 8,
      image: '/assets/images/covers/cover_35.jpeg',
      title: t('tabebek_portal'),
      menuList: [
        {
          name: t('gen_settings'),
          to: '/tabebek-settings/tabebek-portal-settings',
        },
        {
          name: t('integrations'),
          to: '/tabebek-settings/tabebek-integerations-settings',
        },
      ],
    },
  ];

  return (
    <>
      <TitleWrapper>
        <HeadTitle>{t('settings')}</HeadTitle>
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
