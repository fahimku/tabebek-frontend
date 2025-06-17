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

const BuyingDashboard = () => {
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { services, packages } = roleHasPermissionList;

  const data = {
    shortCuts: {
      title: t('quick_access'),
      data: [
        {
          label: t('vendors'),
          redirect: '/vendors',
          hasPermission: services?.view,
        },
        {
          label: t('purchase_orders'),
          redirect: '/buying/purchase-orders',
          hasPermission: services?.view,
        },
        // {
        //   label: 'Bills',
        //   redirect: '/',
        //   hasPermission: services?.view,
        // },
        {
          label: t('vendor_quotation'),
          redirect: '/buying/vendor-quotations',
          hasPermission: services?.view,
        },
        // {
        //   label: t('purchase_order_analysis'),
        //   redirect: '/buying/purchase-order-analysis',
        //   hasPermission: services?.view,
        // },
      ],
    },
    reportsAndMasters: {
      title: t('reports_masters'),
      data: [
        {
          label: t('buying'),
          hasPermission: services?.view,
          child: [
            // {
            //   title: 'Bills',
            //   redirect: '/vendors',
            //   hasPermission: services?.view,
            // },

            // {
            //   title: 'Vendor Payments',
            //   redirect: '/vendors',
            //   hasPermission: services?.view,
            // },

            {
              title: t('material_request'),
              redirect: '/buying/material-request',
              hasPermission: services?.view,
            },
            {
              title: t('request_for_quotation'),
              redirect: '/buying/request-for-quotation',
              hasPermission: services?.view,
            },
            {
              title: t('vendor_quotation'),
              redirect: '/buying/vendor-quotations',
              hasPermission: services?.view,
            },
            {
              title: t('purchase_order'),
              redirect: '/buying/purchase-orders',
              hasPermission: services?.view,
            },
            {
              title: t('Purchase Bill'),
              redirect: '/buying/purchase-bill',
              hasPermission: services?.view,
            },
            {
              title: t('Purchase Receipt'),
              redirect: '/buying/purchase-receipt',
              hasPermission: services?.view,
            },
            // {
            //   title: t('purchase_invoice'),
            //   redirect: '/buying/purchase-invoices',
            //   hasPermission: services?.view,
            // },
          ],
        },
        {
          label: t('items_pricing'),
          hasPermission: services?.view,
          child: [
            {
              title: t('services'),
              redirect: '/services/list',
              hasPermission: services?.view,
            },
            {
              title: t('packages'),
              redirect: '/services/packages/list',
              hasPermission: packages?.view,
            },
            {
              title: t('products'),
              redirect: '/services/products',
              hasPermission: services?.view,
            },
            {
              title: t('warehouse'),
              redirect: '/services/warehouse',
              hasPermission: services?.view,
            },
          ],
        },
        // {
        //   label: t('settings'),
        //   hasPermission: services?.view,
        //   child: [
        //     {
        //       title: t('buying_settings'),
        //       redirect: '/buying/settings',
        //       hasPermission: services?.view,
        //     },
        //     {
        //       title: t('purchase_taxes_and_charges_template'),
        //       redirect: '/buying/purchase-taxes-and-charges-template',
        //       hasPermission: services?.view,
        //     },
        //     {
        //       title: t('terms_and_conditions'),
        //       redirect: '/buying/terms-and-conditions',
        //       hasPermission: services?.view,
        //     },
        //   ],
        // },
        // {
        //   label: t('key_reports'),
        //   hasPermission: services?.view,
        //   child: [
        //     {
        //       title: t('package_summary'),
        //       redirect: '/reports/package-summary',
        //       hasPermission: services?.view,
        //     },
        //     {
        //       title: t('package_assignment'),
        //       redirect: '/reports/package-assignment',
        //       hasPermission: services?.view,
        //     },
        //     {
        //       title: t('invoice_service_sale_summary'),
        //       redirect: '/reports/invoice-service-sale-summary',
        //       hasPermission: services?.view,
        //     },
        //   ],
        // },
        {
          label: t('vendors'),
          hasPermission: services?.view,
          child: [
            {
              title: t('vendors'),
              redirect: '/vendors',
              hasPermission: services?.view,
            },
            {
              title: t('vendors_groups'),
              redirect: '/vendors-groups',
              hasPermission: services?.view,
            },
            // {
            //   title: t('contact'),
            //   redirect: '/contacts',
            //   hasPermission: services?.view,
            // },
            // {
            //   title: t('address'),
            //   redirect: '/address',
            //   hasPermission: services?.view,
            // },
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

export default BuyingDashboard;
