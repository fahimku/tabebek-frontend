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

const SalesDashboard = () => {
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { services, packages } = roleHasPermissionList;

  const data = {
    shortCuts: {
      title: t('quick_access'),
      data: [
        {
          label: t('customers'),
          redirect: '/customers',
          hasPermission: services?.view,
        },
      ],
    },
    reportsAndMasters: {
      title: t('reports_masters'),
      data: [
        {
          label: t('sales'),
          hasPermission: services?.view,
          child: [
            {
              title: t('customers_groups'),
              redirect: '/customer-groups',
              hasPermission: services?.view,
            },
            {
              title: t('customers'),
              redirect: '/customers',
              hasPermission: services?.view,
            },
            {
              title: t('quotations'),
              redirect: '/sales/quotations',
              hasPermission: services?.view,
            },
            {
              title: t('sales_order'),
              redirect: '/sales/sales-order',
              hasPermission: services?.view,
            },
            {
              title: t('sales_invoice'),
              redirect: '/sales/sales-invoices',
              hasPermission: services?.view,
            },
            // {
            //   title: t('sales_return'),
            //   redirect: '/sales/sales-return',
            //   hasPermission: services?.view,
            // },
            // {
            //   title: t('blanket_order'),
            //   redirect: '/sales/blanket-order',
            //   hasPermission: services?.view,
            // },
            // {
            //   title: t('sales_partner'),
            //   redirect: '/sales/sales-partner',
            //   hasPermission: services?.view,
            // },
            // {
            //   title: t('sales_person'),
            //   redirect: '/sales/sales-person',
            //   hasPermission: services?.view,
            // },
          ],
        },
        // {
        //   label: t('settings'),
        //   hasPermission: services?.view,
        //   child: [
        //     {
        //       title: t('selling_setting'),
        //       redirect: '/sales/selling-settings',
        //       hasPermission: services?.view,
        //     },
        //     {
        //       title: t('terms_and_conditions'),
        //       redirect: '/buying/terms-and-conditions',
        //       hasPermission: services?.view,
        //     },
        //     {
        //       title: t('sales_taxes_and_charges_template'),
        //       redirect: '/sales/sales-taxes-and-charges-template',
        //       hasPermission: services?.view,
        //     },
        //     {
        //       title: t('lead_source'),
        //       redirect: '/sales/lead-source',
        //       hasPermission: services?.view,
        //     },
        //     {
        //       title: t('customer_group'),
        //       redirect: '/sales/selling-settings',
        //       hasPermission: services?.view,
        //     },
        //     {
        //       title: t('contact'),
        //       redirect: '/contacts',
        //       hasPermission: services?.view,
        //     },
        //     {
        //       title: t('address'),
        //       redirect: '/address',
        //       hasPermission: services?.view,
        //     },
        //     {
        //       title: t('territory'),
        //       redirect: '/sales/territory',
        //       hasPermission: services?.view,
        //     },
        //     {
        //       title: t('campaign'),
        //       redirect: '/sales/campaign',
        //       hasPermission: services?.view,
        //     },
        //   ],
        // },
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
        //   label: t('key_reports'),
        //   hasPermission: services?.view,
        //   child: [
        //     {
        //       title: t('sales_analytics'),
        //       redirect: '/sales/sales-analytics',
        //       hasPermission: services?.view,
        //     },
        //     {
        //       title: t('sales_order_analytics'),
        //       redirect: '/sales/sales-order-analytics',
        //       hasPermission: services?.view,
        //     },
        //     {
        //       title: t('sales_order_trends'),
        //       redirect: '/sales/sales-order-trends',
        //       hasPermission: services?.view,
        //     },
        //     {
        //       title: t('quotation_trends'),
        //       redirect: '/sales/quotation-trends',
        //       hasPermission: services?.view,
        //     },
        //     {
        //       title: t('inactive_customers'),
        //       redirect: '/sales/inactive-customers',
        //       hasPermission: services?.view,
        //     },
        //     {
        //       title: t('sales_person_wise_transaction_summary'),
        //       redirect: '/sales/sales-person-wise-transaction-summary',
        //       hasPermission: services?.view,
        //     },
        //     {
        //       title: t('item_wise_sales_history'),
        //       redirect: '/sales/item-wise-sales-history',
        //       hasPermission: services?.view,
        //     },
        //     {
        //       title: 'Discount Summary',
        //       redirect: '/reports/discount-summary',
        //       hasPermission: services?.view,
        //     },
        //     {
        //       title: 'Package Summary',
        //       redirect: '/reports/package-summary',
        //       hasPermission: services?.view,
        //     },
        //     {
        //       title: 'Package Assignment',
        //       redirect: '/reports/package-assignment',
        //       hasPermission: services?.view,
        //     },
        //     {
        //       title: 'Invoice Service Sale Summary',
        //       redirect: '/reports/invoice-service-sale-summary',
        //       hasPermission: services?.view,
        //     },
        //     {
        //       title: 'Monthly Sale Summary',
        //       redirect: '/reports/monthly-sales-summary',
        //       hasPermission: services?.view,
        //     },
        //   ],
        // },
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

export default SalesDashboard;

// import React from 'react';
// import ChartOfAccount from './pages/chart-of-account/ChartOfAccount';

// const SalesDashboard = () => {
//   return (
//     <>
//       <ChartOfAccount />
//     </>
//   );
// };

// export default SalesDashboard;
