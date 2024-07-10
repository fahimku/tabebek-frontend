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

const Billing = () => {
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { services, packages } = roleHasPermissionList;

  const data = {
    shortCuts: {
      title: 'Quick Access',
      data: [
        {
          label: 'Service Orders',
          redirect: '/billing/service-orders',
          hasPermission: services?.view,
        },
        {
          label: 'Delivery Notes',
          redirect: '/billing/delivery-notes',
          hasPermission: packages?.view,
        },
        {
          label: 'Invoices',
          redirect: '/billing/invoices',
          hasPermission: services?.view,
        },
        // {
        //   label: 'Payments',
        //   redirect: '/billing/receipts',
        //   hasPermission: services?.view,
        // },
        // {
        //   label: 'Credit Notes',
        //   redirect: '/billing/credit-notes',
        //   hasPermission: services?.view,
        // },
      ],
    },
    reportsAndMasters: {
      title: 'Bills & Payments',
      data: [
        {
          label: 'Bills',
          hasPermission: services?.view,
          child: [
            {
              title: 'Service Orders',
              redirect: '/billing/service-orders',
              hasPermission: services?.view,
            },
            {
              title: 'Delivery Notes',
              redirect: '/billing/delivery-notes',
              hasPermission: packages?.view,
            },
            {
              title: 'Invoices',
              redirect: '/billing/invoices',
              hasPermission: services?.view,
            },
          ],
        },
        {
          label: 'Payments',
          hasPermission: services?.view,
          child: [
            {
              title: 'Payments',
              redirect: '/billing/receipts',
              hasPermission: services?.view,
            },
            {
              title: 'Credit Notes',
              redirect: '/billing/credit-notes',
              hasPermission: services?.view,
            },
          ],
        },
      ],
    },
  };
  return (
    <>
      <Page title="Billing">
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
                              padding: '.5rem 0',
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
    </>
  );
};

export default Billing;

// import React from 'react';
// import BillingMain from 'src/features/billing-new';

// const Billing = () => {
//   return (
//     <>
//       <BillingMain />
//     </>
//   );
// };

// export default Billing;
