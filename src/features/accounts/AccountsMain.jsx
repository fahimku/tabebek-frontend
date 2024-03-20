import React from 'react';
import { Grid, Typography, Box } from '@mui/material';
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import DescriptionIcon from '@mui/icons-material/Description';
import { Link } from 'react-router-dom';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import { HeadTitle, TitleWrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import PermissionsGate from 'src/routes/permissions/PermissionsGate';
import { useSelector } from 'react-redux';

const AccountsMain = () => {
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { services, packages } = roleHasPermissionList;

  const data = {
    shortCuts: {
      title: 'Quick Access',
      data: [
        {
          label: 'Charts of Account',
          redirect: '/accounts/chart-of-account',
          hasPermission: services?.view,
        },
        {
          label: 'Cost Center',
          redirect: '/accounts/cost-center',
          hasPermission: packages?.view,
        },
        {
          label: 'Dimensions',
          redirect: '/accounts/dimentions',
          hasPermission: services?.view,
        },
      ],
    },
    reportsAndMasters: {
      title: 'Reports & Masters',
      data: [
        {
          label: 'Accounts',
          hasPermission: services?.view,
          child: [
            {
              title: 'Charts of Account',
              redirect: '/accounts/chart-of-account',
              hasPermission: services?.view,
            },
            {
              title: 'Cost Center',
              redirect: '/accounts/cost-center',
              hasPermission: packages?.view,
            },
            {
              title: 'Dimensions',
              redirect: '/accounts/dimentions',
              hasPermission: services?.view,
            },
            {
              title: 'Journal Entry',
              redirect: '/accounts/journal-entry',
              hasPermission: services?.view,
            },
          ],
        },

        {
          label: 'General Lager',
          hasPermission: services?.view,
          child: [
            {
              title: 'Journal Entry',
              redirect: '/accounts/journal-entry',
              hasPermission: services?.view,
            },
            {
              title: 'Customer Ledger Summary',
              redirect: '/accounts/customer-ledger-summary',
              hasPermission: services?.view,
            },
            {
              title: 'Supplier Ledger Summary',
              redirect: '/accounts/supplier-ledger-summary',
              hasPermission: services?.view,
            },
            {
              title: 'General Ledger',
              redirect: '/accounts/general-ledger',
              hasPermission: services?.view,
            },
          ],
        },
        {
          label: 'Accounts Receivable',
          hasPermission: services?.view,
          child: [
            {
              title: 'Sales Invoice',
              redirect: '/sales/sales-invoices',
              hasPermission: services?.view,
            },

            {
              title: 'Customer',
              redirect: '/customers',
              hasPermission: services?.view,
            },
            {
              title: 'Payment Entry',
              redirect: '/accounts/payment-entry',
              hasPermission: services?.view,
            },
            {
              title: 'Payment Request',
              redirect: '/accounts/payment-request',
              hasPermission: services?.view,
            },
            {
              title: 'Payment Reconciliation',
              redirect: '/accounts/payment-reconciliation',
              hasPermission: services?.view,
            },
            {
              title: 'Accounts Receivable',
              redirect: '/accounts/accounts-receivable',
              hasPermission: services?.view,
            },
            {
              title: 'Accounts Receivable Summary',
              redirect: '/accounts/accounts-receivable-summary',
              hasPermission: services?.view,
            },
            {
              title: 'Sales Register',
              redirect: '/accounts/sales-register',
              hasPermission: services?.view,
            },
            {
              title: 'Item-wise Sales Register',
              redirect: '/accounts/item-wise-sales-register',
              hasPermission: services?.view,
            },
            {
              title: 'Delivered Item to be Billed',
              redirect: '/accounts/delivered-item-to-be-billed',
              hasPermission: services?.view,
            },

            {
              title: 'Sales Order Analysis',
              redirect: '/sales/sales-order-analytics',
              hasPermission: services?.view,
            },
          ],
        },
        {
          label: 'Settings',
          hasPermission: services?.view,
          child: [
            {
              title: 'Mode Of Payment',
              redirect: '/accounts/modes-of-payment',
              hasPermission: services?.view,
            },
          ],
        },
        {
          label: 'Accounts Payable',
          hasPermission: services?.view,
          child: [
            {
              title: 'Purchase Invoice',
              redirect: '/buying/purchase-invoices',
              hasPermission: services?.view,
            },

            {
              title: 'Vendor',
              redirect: '/vendors',
              hasPermission: services?.view,
            },
            {
              title: 'Payment Entry',
              redirect: '/accounts/payment-entry',
              hasPermission: services?.view,
            },
            {
              title: 'Payment Reconciliation',
              redirect: '/accounts/payment-reconciliation',
              hasPermission: services?.view,
            },
            {
              title: 'Accounts Payable',
              redirect: '/accounts/accounts-payable',
              hasPermission: services?.view,
            },
            {
              title: 'Accounts Payable Summary',
              redirect: '/accounts/accounts-payable-summary',
              hasPermission: services?.view,
            },
            {
              title: 'Purchase Register',
              redirect: '/accounts/purchase-register',
              hasPermission: services?.view,
            },
            {
              title: 'Item-wise Purchase Register',
              redirect: '/accounts/item-wise-purchase-register',
              hasPermission: services?.view,
            },
            {
              title: 'Purchase Order Analysis',
              redirect: '/buying/purchase-order-analysis',
              hasPermission: services?.view,
            },
            {
              title: 'Received Items To Be Billed',
              redirect: '/account/received-items-to-be-billed',
              hasPermission: services?.view,
            },
          ],
        },
        {
          label: 'Financial Statements',
          hasPermission: services?.view,
          child: [
            {
              title: 'Trial Balance',
              redirect: '/accounts/trial-balance',
              hasPermission: services?.view,
            },
            {
              title: 'Profit and Loss Statement',
              redirect: '/accounts/profit-and-loss-statement',
              hasPermission: services?.view,
            },
            {
              title: 'Balance Sheet',
              redirect: '/accounts/balance-sheet',
              hasPermission: services?.view,
            },
            {
              title: 'Cash Flow',
              redirect: '/accounts/cash-flow',
              hasPermission: services?.view,
            },
            {
              title: 'Consolidated Financial Statement',
              redirect: '/accounts/consolidated-financial-statement',
              hasPermission: services?.view,
            },
          ],
        },
        {
          label: 'Budget',
          hasPermission: services?.view,
          child: [
            {
              title: 'Budget',
              redirect: '/accounts/chart-of-account',
              hasPermission: services?.view,
            },
            {
              title: 'Monthly Distribution',
              redirect: '/accounts/cost-center',
              hasPermission: packages?.view,
            },
            {
              title: 'Dimensions',
              redirect: '/accounts/dimentions',
              hasPermission: services?.view,
            },
            {
              title: 'Journal Entry',
              redirect: '/accounts/journal-entry',
              hasPermission: services?.view,
            },
            {
              title: 'Budget',
              redirect: '/accounts/budget',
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

export default AccountsMain;

// import React from 'react';
// import ChartOfAccount from './pages/chart-of-account/ChartOfAccount';

// const AccountsMain = () => {
//   return (
//     <>
//       <ChartOfAccount />
//     </>
//   );
// };

// export default AccountsMain;
