import React from 'react';
import { Grid, Typography, Box, IconButton } from '@mui/material';
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import DescriptionIcon from '@mui/icons-material/Description';
import { Link } from 'react-router-dom';
import StarIcon from '@mui/icons-material/Star';
import StarBorderIcon from '@mui/icons-material/StarBorder';

const data = {
  shortCuts: {
    title: 'Short Cuts',
    data: [
      {
        label: 'Chart of Accounts',
        redirect: '',
        hasPermission: true,
      },
      {
        label: 'General Ledger',
        redirect: '',
        hasPermission: true,
      },
      {
        label: 'Journal Entry',
        redirect: '',
        hasPermission: true,
      },
      {
        label: 'Purchase Invoice',
        redirect: '',
        hasPermission: true,
      },
      {
        label: 'Accounts Receivable',
        redirect: '',
        hasPermission: true,
      },
      {
        label: 'Payment Entry',
        redirect: '',
        hasPermission: true,
      },
      {
        label: 'Sales Invoice',
        redirect: '',
        hasPermission: true,
      },
      {
        label: 'Purchase Invoice',
        redirect: '',
        hasPermission: true,
      },
      {
        label: 'Dashboard',
        redirect: 'cost-center',
        hasPermission: true,
      },
    ],
  },
  reportsAndMasters: {
    title: 'Inventory',
    data: [
      {
        label: 'Accounting Masters',
        hasPermission: true,
        child: [
          {
            title: 'Company',
            redirect: 'account',
            hasPermission: true,
          },
          {
            title: 'Accounts',
            redirect: 'account',
            hasPermission: true,
          },
          {
            title: 'Finance Book',
            redirect: 'account',
            hasPermission: true,
          },
          {
            title: 'Accounting Dimension',
            redirect: 'account',
            hasPermission: true,
          },
          {
            title: 'Payment Term',
            redirect: 'account',
            hasPermission: true,
          },
          {
            title: 'Accounting Dimension',
            redirect: 'account',
            hasPermission: true,
          },
        ],
      },
      {
        label: 'Sales Invoice',
        hasPermission: true,
        child: [
          {
            title: 'Unit',
            redirect: 'account',
            hasPermission: true,
          },
        ],
      },
      {
        label: 'Purchase Invoice',
        hasPermission: true,
        child: [
          {
            title: 'Categories',
            redirect: 'account',
            hasPermission: true,
          },
        ],
      },
      {
        label: 'Dashboard',
        hasPermission: true,
        child: [
          {
            title: 'Unit Types',
            redirect: 'account',
            hasPermission: true,
          },
        ],
      },
    ],
  },
};

const ModuleDashboard = ({ customJSX }) => {
  return (
    <Box>
      <>{customJSX}</>
      <Box>
        <Box sx={{ my: '1rem' }}>
          <Typography variant="h5"> {data.shortCuts.title}</Typography>
        </Box>
        <Grid container rowSpacing={2}>
          {data &&
            data?.shortCuts &&
            data?.shortCuts?.data &&
            data?.shortCuts?.data.length > 0 &&
            data?.shortCuts?.data.map((item, index) =>
              item.hasPermission ? (
                <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
                  <Link to={item.redirect} style={{ textDecoration: 'none' }}>
                    <Box
                      style={{
                        padding: '0 .5rem',
                        cursor: 'pointer',
                        width: '100%',
                        display: '-webkit-box',
                        webkitBoxOrient: 'vertical',
                        webkitLineClamp: '1',
                        overflow: 'hidden',
                      }}
                    >
                      <Typography
                        fontSize={'1.1rem'}
                        variant="p"
                        sx={{
                          color: '#7f7f7f',
                          '&:hover': { color: '#0e8fa9' },
                        }}
                      >
                        {item.label} <ArrowOutwardIcon fontSize="1.1rem" color="primary" sx={{ mt: '3.2px' }} />
                      </Typography>
                    </Box>
                  </Link>
                </Grid>
              ) : (
                <></>
              )
            )}
        </Grid>
      </Box>

      <Box>
        <Box sx={{ m: '2rem 0 1rem 0    ' }}>
          <Typography variant="h5"> {data.reportsAndMasters.title}</Typography>
        </Box>
        <Grid container rowSpacing={2}>
          {data &&
            data.reportsAndMasters &&
            data.reportsAndMasters?.data &&
            data.reportsAndMasters?.data.length > 0 &&
            data.reportsAndMasters?.data.map((item, index) =>
              item.hasPermission ? (
                <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
                  <Box>
                    <Box
                      style={{
                        padding: '0 .5rem',
                        width: '100%',
                        display: '-webkit-box',
                        webkitBoxOrient: 'vertical',
                        webkitLineClamp: '1',
                        overflow: 'hidden',
                        height: '50px',
                      }}
                    >
                      <Typography
                        fontSize={'1.2rem'}
                        variant="div"
                        sx={{
                          color: '#7f7f7f',
                        }}
                      >
                        <DescriptionIcon
                          sx={{ fontSize: '2rem !important', m: '0', p: '0', transform: 'translateY(0.5rem)' }}
                          color={'primary'}
                        />{' '}
                        {item.label}
                      </Typography>
                      <Box></Box>
                    </Box>
                    <Box component={'ul'}>
                      {item?.child &&
                        item?.child?.length > 0 &&
                        item.child.map((val) =>
                          val.hasPermission ? (
                            <Link to={item.redirect} style={{ textDecoration: 'none' }}>
                              <Box
                                style={{
                                  padding: '0 .5rem',
                                  width: 'calc(100% - 1rem)',
                                  display: '-webkit-box',
                                  webkitBoxOrient: 'vertical',
                                  webkitLineClamp: '1',
                                  overflow: 'hidden',
                                  margin: '.5rem 0 .5rem 1rem',
                                }}
                                component={'li'}
                              >
                                <Typography
                                  fontSize={'1.1rem'}
                                  variant="div"
                                  sx={{
                                    color: '#7f7f7f',
                                  }}
                                >
                                  <IconButton onClick={() => {}}>
                                    <StarBorderIcon
                                      sx={{ transform: 'translateY(0.125rem)', fontSize: '1.2rem' }}
                                      color={'primary'}
                                    />
                                  </IconButton>{' '}
                                  {val.title}{' '}
                                  <ArrowOutwardIcon fontSize="1.1rem" color="primary" sx={{ mt: '3.2px' }} />
                                </Typography>
                                <Box></Box>
                              </Box>
                            </Link>
                          ) : (
                            <></>
                          )
                        )}
                    </Box>
                  </Box>
                </Grid>
              ) : (
                <></>
              )
            )}
        </Grid>
      </Box>
    </Box>
  );
};

export default ModuleDashboard;
