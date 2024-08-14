import React from 'react';
import { Grid, Typography, Box, IconButton } from '@mui/material';
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import DescriptionIcon from '@mui/icons-material/Description';
import { Link, useNavigate } from 'react-router-dom';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import { HeadTitle, TitleWrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import PermissionsGate from 'src/routes/permissions/PermissionsGate';
import { useSelector } from 'react-redux';
import Page from 'src/components/Page';
import AddIcon from '@mui/icons-material/Add';
import { handleSOReset } from 'src/features/billing-new/service-orders/config/ServiceOrderSlice';
import { handleCashSOReset } from 'src/features/billing-new/service-orders/cash-service-order/config/CashServiceOrderSlice';
import { handleInsSOReset } from 'src/features/billing-new/service-orders/insurance-service-order/config/ServiceOrderInsuranceSlice';
import { handleCreditSOReset } from 'src/features/billing-new/service-orders/credit-service-order/config/CreditServiceOrderSlice';
import { useDispatch } from 'react-redux';

const Billing = () => {
  const dispatch = useDispatch();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { billings, packages } = roleHasPermissionList;

  const navigate = useNavigate();

  const handleNavigate = (item) => {
    var lable = item?.label || item?.title
    if (lable === 'Service Orders' || lable === 'Service Orders') {
      dispatch(handleSOReset());
      dispatch(handleCashSOReset());
      dispatch(handleInsSOReset());
      dispatch(handleCreditSOReset());
      navigate(item?.navigate);
    } else {
      navigate(item?.navigate);
    }
  };

  const data = {
    shortCuts: {
      title: 'Quick Access',
      data: [
        {
          label: 'Service Orders',
          redirect: '/billing/service-orders',
          hasPermission: billings?.view,
          navigate: '/billing/add-service-order',
        },
        // {
        //   label: 'Delivery Notes',
        //   redirect: '/billing/delivery-notes',
        //   hasPermission: packages?.view,
        // },
        {
          label: 'Invoices',
          redirect: '/billing/invoices',
          hasPermission: billings?.view,
          navigate: '',
        },
        {
          label: 'Payments',
          redirect: '/billing/receipts',
          hasPermission: billings?.view,
          navigate: '/billing/receipts/simple-payment',
        },
        // {
        //   label: 'Credit Notes',
        //   redirect: '/billing/credit-notes',
        //   hasPermission: billings?.view,
        // },
      ],
    },
    reportsAndMasters: {
      title: 'Bills & Payments',
      data: [
        {
          label: 'Bills',
          hasPermission: billings?.view,
          child: [
            {
              title: 'Service Orders',
              redirect: '/billing/service-orders',
              hasPermission: billings?.view,
              navigate: '/billing/add-service-order',
            },
            // {
            //   title: 'Delivery Notes',
            //   redirect: '/billing/delivery-notes',
            //   hasPermission: packages?.view,
            // },

            {
              title: 'Invoices',
              redirect: '/billing/invoices',
              hasPermission: billings?.view,
              navigate: '',
            },
          ],
        },
        {
          label: 'Payments',
          hasPermission: billings?.view,
          child: [
            {
              title: 'Payments',
              redirect: '/billing/receipts',
              hasPermission: billings?.view,
              navigate: '/billing/receipts/simple-payment',
            },
            {
              title: 'Credit Notes',
              redirect: '/billing/credit-notes',
              hasPermission: billings?.view,
              navigate: '/billing/credit-note/create-credit-note',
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
                <Grid item xs={12} sm={6} md={4} lg={3} key={index} sx={{ display: 'flex' }}>
                  <Link to={item.redirect} style={{ textDecoration: 'none' }}>
                    <Box
                      sx={{
                        color: '#7f7f7f',
                        '&:hover': { color: '#0e8fa9' },
                      }}
                    >
                      <Typography variant="p">{item.label}</Typography>
                      {!item?.navigate && <ArrowOutwardIcon fontSize="1rem" color="primary" />}
                    </Box>
                  </Link>
                  {item?.navigate && (
                    <IconButton
                      onClick={() => {
                        handleNavigate(item);
                      }}
                      sx={{ ml: 0.5, width: '1.5625rem', height: '1.5625rem' }}
                    >
                      <AddIcon color={'primary'} />
                    </IconButton>
                  )}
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
                        <Box display={'flex'}>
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
                          {val?.navigate && (
                            <IconButton
                              onClick={() => {
                                handleNavigate(val);
                              }}
                              sx={{ ml: 0.5, mt: 1, width: '1.5625rem', height: '1.5625rem' }}
                            >
                              <AddIcon color={'primary'} />
                            </IconButton>
                          )}
                        </Box>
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
