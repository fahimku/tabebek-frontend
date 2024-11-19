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

const InventoryDashboard = () => {
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { services, packages } = roleHasPermissionList;

  const data = {
    shortCuts: {
      title: 'Quick Access',
      data: [
        {
          label: 'Services',
          redirect: '/services/list',
          hasPermission: services?.view,
        },
        {
          label: 'Packages',
          redirect: '/services/packages/list',
          hasPermission: packages?.view,
        },
        {
          label: 'Products',
          redirect: '/services/products',
          hasPermission: services?.view,
        },
      ],
    },
    reportsAndMasters: {
      title: 'Reports & Masters',
      data: [
        {
          label: 'Sellings',
          hasPermission: services?.view,
          child: [
            {
              title: 'Services',
              redirect: '/services/list',
              hasPermission: services?.view,
            },
            {
              title: 'Packages',
              redirect: '/services/packages/list',
              hasPermission: packages?.view,
            },
            {
              title: 'Offers',
              redirect: '/services/offers/list',
              hasPermission: packages?.view,
            },
            {
              title: 'Products',
              redirect: '/services/products',
              hasPermission: services?.view,
            },
            {
              title: 'Warehouse',
              redirect: '/services/warehouse',
              hasPermission: services?.view,
            },
          ],
        },
        {
          label: 'Settings',
          hasPermission: services?.view,
          child: [
            {
              title: 'Categories',
              redirect: '/services/categories',
              hasPermission: services?.view,
            },
            {
              title: 'Unit Types',
              redirect: '/services/unite-types',
              hasPermission: services?.view,
            },
            {
              title: 'Classifications',
              redirect: '/classifications/list',
              hasPermission: services?.view,
            },
            {
              title: 'Specialities',
              redirect: '/speciality/list',
              hasPermission: services?.view,
            },
          ],
        },
        // {
        //   label: 'Settings',
        //   hasPermission: services?.view,
        //   child: [
        //     {
        //       title: 'Categories',
        //       redirect: '/services/categories',
        //       hasPermission: services?.view,
        //     },
        //     {
        //       title: 'Unit Types',
        //       redirect: '/services/unite-types',
        //       hasPermission: services?.view,
        //     },
        //   ],
        // },
      ],
    },
  };
  return (
    <Page title="Tabebek | Inventory">
      <Box sx={boxWrapper}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TitleWrapper>
              <HeadTitle>{data.shortCuts.title}</HeadTitle>
            </TitleWrapper>
          </Grid>
          {data?.shortCuts?.data?.map((item, index) => (
            <PermissionsGate access={item.hasPermission}>
              <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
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
          {data.reportsAndMasters?.data.map((item, index) => (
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
                  {item.child.map((val) =>
                    val.hasPermission ? (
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
                    ) : (
                      <></>
                    )
                  )}
                </Box>
              </Grid>
            </PermissionsGate>
          ))}
        </Grid>
      </Box>
    </Page>
  );
};

export default InventoryDashboard;
