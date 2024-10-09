import React from 'react';
import { Grid, Typography, Box } from '@mui/material';
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import DescriptionIcon from '@mui/icons-material/Description';
import { Link } from 'react-router-dom';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import { HeadTitle, TitleWrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import PermissionsGate from 'src/routes/permissions/PermissionsGate';
import { useSelector } from 'react-redux';
import Page from 'src/components/Page';
import TabebekSettingMain from 'src/features/tabebek-settings/TabebekSettingMain';

const Settings = () => {
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { organization, business_unit, users, taxes, payment_terms, reminder_profile } = roleHasPermissionList;

  const data = {
    shortCuts: {
      title: 'Quick Access',
      data: [
        {
          label: 'Organization',
          redirect: '/company',
          hasPermission: organization?.view,
        },
        {
          label: 'Business Unit',
          redirect: '/business-unit',
          hasPermission: business_unit?.view,
        },
        {
          label: 'Users',
          redirect: '/users',
          hasPermission: users?.view,
        },
        // {
        //   label: 'taxes',
        //   redirect: '/tax',
        //   hasPermission: taxes?.view,
        // },
      ],
    },
    reportsAndMasters: {
      title: 'Organization',
      data: [
        {
          label: 'Organization',
          hasPermission: organization?.view,
          child: [
            {
              title: 'Organization',
              redirect: '/company',
              hasPermission: organization?.view,
            },
            {
              title: 'Business Unit',
              redirect: '/business-unit',
              hasPermission: business_unit?.view,
            },
            {
              title: 'Users',
              redirect: '/users',
              hasPermission: users?.view,
            },
          ],
        },
        {
          label: 'Settings',
          hasPermission: organization?.view,
          child: [
            // {
            //   title: 'Taxes',
            //   redirect: '/tax',
            //   hasPermission: taxes?.view,
            // },
            {
              title: 'Payments Terms',
              redirect: '/payment-terms',
              hasPermission: payment_terms?.view,
            },
            {
              title: 'Reminder Profile',
              redirect: '/reminder-profile',
              hasPermission: reminder_profile?.view,
            },
          ],
        },
      ],
    },
  };

  return (
    <Page title="Tabebek | Settings">
      {/* <Box sx={boxWrapper}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TitleWrapper>
              <HeadTitle>{data.shortCuts.title}</HeadTitle>
            </TitleWrapper>
          </Grid>
          {data?.shortCuts?.data?.map((item, index) => (
            <PermissionsGate access={item.hasPermission}>
              <Grid item xs={12} sm={6} md={4} lg={2} key={index}>
                <Link to={item.redirect} style={{ textDecoration: 'none' }}>
                  <Box
                    sx={{
                      color: '#7f7f7f',
                      '&:hover': { color: '#0e8fa9' },
                    }}
                  >
                    <Typography variant="p">{item.label}</Typography>
                    <ArrowOutwardIcon fontSize="1rem" color="primary" />
                  </Box>
                </Link>
              </Grid>
            </PermissionsGate>
          ))}
        </Grid>

        <Grid container marginTop spacing={2}>
          <Grid item xs={12}>
            <TitleWrapper>
              <HeadTitle>{data.reportsAndMasters.title}</HeadTitle>
            </TitleWrapper>
          </Grid>
          {data.reportsAndMasters?.data?.map((item, index) => (
            <PermissionsGate access={item.hasPermission}>
              <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'flex-start',
                    alignItems: 'center',
                    color: '#7f7f7f',
                    marginBottom: '1rem',
                    fontSize: '1.1rem !important',
                    '.MuiSvgIcon-root': {
                      marginRight: '10px',
                      fontSize: '1.3rem',
                    },
                  }}
                >
                  <DescriptionIcon color="primary" />
                  <Typography variant="p">{item.label}</Typography>
                </Box>
                <Box component={'ul'}>
                  {item?.child?.map((val) => (
                    <PermissionsGate access={val.hasPermission}>
                      <Link to={val?.redirect} style={{ textDecoration: 'none' }}>
                        <Box
                          sx={{
                            display: 'flex',
                            justifyContent: 'flex-start',
                            alignItems: 'center',
                            padding: '.25rem 0',
                            color: '#7f7f7f',
                            fontSize: '14px !important',
                            '&:hover': { color: '#0e8fa9' },
                            '.MuiSvgIcon-root': {
                              marginRight: '10px',
                              backgroundColor: '#f6f6f6',
                              padding: '0.3125rem',
                              borderRadius: '0.3125rem',
                            },
                          }}
                        >
                          <StarBorderIcon color={'primary'} />
                          <Typography variant="p">{val.title}</Typography>
                        </Box>
                      </Link>
                    </PermissionsGate>
                  ))}
                </Box>
              </Grid>
            </PermissionsGate>
          ))}
        </Grid>
      </Box> */}

      <TabebekSettingMain />
    </Page>
  );
};

export default Settings;
