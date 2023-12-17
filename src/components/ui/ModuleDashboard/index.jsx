import React from 'react';
import { Grid, Typography, Box, IconButton } from '@mui/material';
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import DescriptionIcon from '@mui/icons-material/Description';
import { Link } from 'react-router-dom';
import StarIcon from '@mui/icons-material/Star';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import { HeadTitle, TitleWrapper, boxWrapper } from 'src/services/shared/sharedStyle';

const data = {
  shortCuts: {
    title: 'Quick Access',
    data: [
      {
        label: 'Services',
        redirect: '/services',
        hasPermission: true,
      },
      {
        label: 'Packages',
        redirect: '/services/packages/list',
        hasPermission: true,
      },
      {
        label: 'Products',
        redirect: '',
        hasPermission: true,
      },
      // {
      //   label: 'Purchase Invoice',
      //   redirect: '',
      //   hasPermission: true,
      // },
      // {
      //   label: 'Accounts Receivable',
      //   redirect: '',
      //   hasPermission: true,
      // },
      // {
      //   label: 'Payment Entry',
      //   redirect: '',
      //   hasPermission: true,
      // },
      // {
      //   label: 'Sales Invoice',
      //   redirect: '',
      //   hasPermission: true,
      // },
      // {
      //   label: 'Purchase Invoice',
      //   redirect: '',
      //   hasPermission: true,
      // },
      // {
      //   label: 'Dashboard',
      //   redirect: 'cost-center',
      //   hasPermission: true,
      // },
    ],
  },
  reportsAndMasters: {
    title: 'Reports & Masters',
    data: [
      {
        label: 'Sellings',
        hasPermission: true,
        child: [
          {
            title: 'Services',
            redirect: '/services',
            hasPermission: true,
          },
          {
            title: 'Packages',
            redirect: '/services/packages/list',
            hasPermission: true,
          },
          {
            title: 'Products',
            redirect: '',
            hasPermission: true,
          },
          // {
          //   title: 'Accounting Dimension',
          //   redirect: 'account',
          //   hasPermission: true,
          // },
          // {
          //   title: 'Payment Term',
          //   redirect: 'account',
          //   hasPermission: true,
          // },
          // {
          //   title: 'Accounting Dimension',
          //   redirect: 'account',
          //   hasPermission: true,
          // },
        ],
      },
      {
        label: 'Settings',
        hasPermission: true,
        child: [
          {
            title: 'Categories',
            redirect: '/services/categories',
            hasPermission: true,
          },
          {
            title: 'Unit Types',
            redirect: '/products-unit-type',
            hasPermission: true,
          },
        ],
      },
      // {
      //   label: 'Unit Types',
      //   hasPermission: true,
      //   child: [
      //     {
      //       title: 'Categories',
      //       redirect: '/products-unit-type',
      //       hasPermission: true,
      //     },
      //   ],
      // },
      // {
      //   label: 'Dashboard',
      //   hasPermission: true,
      //   child: [
      //     {
      //       title: 'Unit Types',
      //       redirect: 'account',
      //       hasPermission: true,
      //     },
      //   ],
      // },
    ],
  },
};

const ModuleDashboard = ({ customJSX }) => {
  return (
    <Box sx={boxWrapper}>
      {/* <>{customJSX}</> */}
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{data.shortCuts.title}</HeadTitle>
          </TitleWrapper>
        </Grid>
        {data?.shortCuts?.data?.map((item, index) =>
          item.hasPermission ? (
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
          ) : (
            <></>
          )
        )}
      </Grid>

      <Grid container marginTop spacing={2}>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{data.reportsAndMasters.title}</HeadTitle>
          </TitleWrapper>
        </Grid>
        {data.reportsAndMasters?.data.map((item, index) =>
          item.hasPermission ? (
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
                    marginRight: '5px',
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
                          padding: '.5rem 1rem',
                          color: '#7f7f7f',
                          fontSize: '14px !important',
                          '&:hover': { color: '#0e8fa9' },
                          '.MuiSvgIcon-root': {
                            marginRight: '5px',
                            backgroundColor: '#f6f6f6',
                            padding: '5px',
                            borderRadius: '5px',
                          },
                        }}
                      >
                        <StarBorderIcon color={'primary'} />
                        <Typography variant="p">{val.title}</Typography>
                      </Box>
                      {/* <Box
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
                          <StarBorderIcon
                            sx={{ transform: 'translateY(0.125rem)', fontSize: '1.2rem' }}
                            color={'primary'}
                          />
                          {val.title}
                        </Typography>
                        <Box></Box>
                      </Box> */}
                    </Link>
                  ) : (
                    <></>
                  )
                )}
              </Box>
            </Grid>
          ) : (
            <></>
          )
        )}
      </Grid>
    </Box>
  );
};

export default ModuleDashboard;
