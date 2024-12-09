import React from 'react';
import { Grid, Typography, Box } from '@mui/material';
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import DescriptionIcon from '@mui/icons-material/Description';
import { Link } from 'react-router-dom';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import { HeadTitle, TitleWrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import PermissionsGate from 'src/routes/permissions/PermissionsGate';
import { useSelector } from 'react-redux';
import { t } from 'i18next';

const AssetsDashboard = () => {
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { services, packages } = roleHasPermissionList;

  const data = {
    shortCuts: {
      title: t('quick_access'),
      data: [
        {
          label: 'Assets',
          redirect: '/assets/assets',
          hasPermission: services?.view,
        },
        {
          label: 'Assets Category',
          redirect: '/assets/assets-category',
          hasPermission: packages?.view,
        },
      ],
    },
    reportsAndMasters: {
      title: 'Reports & Masters',
      data: [
        {
          label: 'Assets',
          hasPermission: services?.view,
          child: [
            {
              title: 'Assets',
              redirect: '/assets/assets',
              hasPermission: services?.view,
            },
            {
              title: 'Location',
              redirect: '/assets/locations',
              hasPermission: services?.view,
            },
            {
              title: 'Assets Category',
              redirect: '/assets/assets-category',
              hasPermission: services?.view,
            },
            {
              title: 'Assets Movement',
              redirect: '/assets/assets-movement',
              hasPermission: services?.view,
            },
          ],
        },
        {
          label: 'Maintenance',
          hasPermission: services?.view,
          child: [
            {
              title: 'Asset Maintenance Team',
              redirect: '/assets/assets-maintenance-team',
              hasPermission: services?.view,
            },
            {
              title: 'Asset Maintenance',
              redirect: '/assets/assets-maintenance',
              hasPermission: services?.view,
            },
            {
              title: 'Asset Maintenance Log',
              redirect: '/assets/assets-maintenance-log',
              hasPermission: services?.view,
            },
            {
              title: 'Assets Value Adjustment',
              redirect: '/assets/assets-value-adjustment',
              hasPermission: services?.view,
            },
            {
              title: 'Assets Repair',
              redirect: '/assets/assets-repair',
              hasPermission: services?.view,
            },
            {
              title: 'Assets Capitalization',
              redirect: '/assets/assets-capitalization',
              hasPermission: services?.view,
            },
          ],
        },
        {
          label: 'Reports',
          hasPermission: services?.view,
          child: [
            {
              title: 'Asset Depreciation Ledger',
              redirect: '/assets/assets-depreciation-ledger',
              hasPermission: services?.view,
            },
            {
              title: 'Asset Depreciations and Balances',
              redirect: '/assets/assets-depreciations-and-balances',
              hasPermission: services?.view,
            },
            {
              title: 'Asset Maintenance',
              redirect: '/assets/assets-maintenance',
              hasPermission: services?.view,
            },
          ],
        },
      ],
    },
  };
  return (
    <Box sx={boxWrapper}>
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
                            padding: '5px',
                            borderRadius: '5px',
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
    </Box>
  );
};

export default AssetsDashboard;

// import React from 'react';
// import ChartOfAccount from './pages/chart-of-account/ChartOfAccount';

// const AssetsDashboard = () => {
//   return (
//     <>
//       <ChartOfAccount />
//     </>
//   );
// };

// export default AssetsDashboard;
