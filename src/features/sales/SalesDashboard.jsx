import React from 'react';
import { Grid, Typography, Box } from '@mui/material';
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import DescriptionIcon from '@mui/icons-material/Description';
import { Link } from 'react-router-dom';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import { HeadTitle, TitleWrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import PermissionsGate from 'src/routes/permissions/PermissionsGate';
import { useSelector } from 'react-redux';

const SalesDashboard = () => {
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { services, packages } = roleHasPermissionList;

  const data = {
    shortCuts: {
      title: 'Quick Access',
      data: [
        {
          label: 'Customers',
          redirect: '/customers',
          hasPermission: services?.view,
        },
      ],
    },
    reportsAndMasters: {
      title: 'Reports & Masters',
      data: [
        {
          label: 'Sales',
          hasPermission: services?.view,
          child: [
            {
              title: 'Customers Groups',
              redirect: '/customer-groups',
              hasPermission: services?.view,
            },
            {
              title: 'Customers',
              redirect: '/customers',
              hasPermission: services?.view,
            },

            {
              title: 'Quotation',
              redirect: '/sales/quotations',
              hasPermission: services?.view,
            },
            {
              title: 'Sales Order',
              redirect: '/sales/sales-order',
              hasPermission: services?.view,
            },
            {
              title: 'Sales Invoice',
              redirect: '/sales/sales-invoices',
              hasPermission: services?.view,
            },
            {
              title: 'Sales Return',
              redirect: '/sales/sales-return',
              hasPermission: services?.view,
            },
            {
              title: 'Blanket order',
              redirect: '/sales/blanket-order',
              hasPermission: services?.view,
            },
            {
              title: 'Sales Partner',
              redirect: '/sales/sales-partner',
              hasPermission: services?.view,
            },
            {
              title: 'Sales Person',
              redirect: '/sales/sales-person',
              hasPermission: services?.view,
            },
          ],
        },
        {
          label: 'Settings',
          hasPermission: services?.view,
          child: [
            {
              title: 'Selling Setting',
              redirect: '/sales/selling-settings',
              hasPermission: services?.view,
            },
            {
              title: 'Terms and Conditions',
              redirect: '/buying/terms-and-conditions',
              hasPermission: services?.view,
            },
            {
              title: 'Sales Taxes and Charges Template',
              redirect: '/sales/sales-taxes-and-charges-template',
              hasPermission: services?.view,
            },
            {
              title: 'Lead Source',
              redirect: '/sales/lead-source',
              hasPermission: services?.view,
            },
            {
              title: 'Customer Group',
              redirect: '/sales/selling-settings',
              hasPermission: services?.view,
            },
            {
              title: 'Contact',
              redirect: '/contacts',
              hasPermission: services?.view,
            },
            {
              title: 'Address',
              redirect: '/address',
              hasPermission: services?.view,
            },
            {
              title: 'Territory',
              redirect: '/sales/territory',
              hasPermission: services?.view,
            },
            {
              title: 'Campaign',
              redirect: '/sales/campaign',
              hasPermission: services?.view,
            },
          ],
        },
        {
          label: 'Items & Pricing',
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
          label: 'Key Reports',
          hasPermission: services?.view,
          child: [
            {
              title: 'Sales Analytics',
              redirect: '/sales/sales-analytics',
              hasPermission: services?.view,
            },
            {
              title: 'Sales Order Analytics',
              redirect: '/sales/sales-order-analytics',
              hasPermission: services?.view,
            },
            {
              title: 'Sales Order Trends',
              redirect: '/sales/sales-order-trends',
              hasPermission: services?.view,
            },
            {
              title: 'Quotation Trends',
              redirect: '/sales/quotation-trends',
              hasPermission: services?.view,
            },
            {
              title: 'Inactive Customers',
              redirect: '/sales/inactive-customers',
              hasPermission: services?.view,
            },
            {
              title: 'Sales Person-wise Transaction Summary',
              redirect: '/sales/sales-person-wise-transaction-summary',
              hasPermission: services?.view,
            },
            {
              title: 'Item-wise Sales History',
              redirect: '/sales/item-wise-sales-history',
              hasPermission: services?.view,
            },
            // {
            //   title: 'Discount Summary',
            //   redirect: '/reports/discount-summary',
            //   hasPermission: services?.view,
            // },
            // {
            //   title: 'Package Summary',
            //   redirect: '/reports/package-summary',
            //   hasPermission: services?.view,
            // },
            // {
            //   title: 'Package Assignment',
            //   redirect: '/reports/package-assignment',
            //   hasPermission: services?.view,
            // },
            // {
            //   title: 'Invoice Service Sale Summary',
            //   redirect: '/reports/invoice-service-sale-summary',
            //   hasPermission: services?.view,
            // },
            // {
            //   title: 'Monthly Sale Summary',
            //   redirect: '/reports/monthly-sales-summary',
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
