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
import { Add } from '@mui/icons-material';

const Insurance = () => {
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { services, packages } = roleHasPermissionList;

  const navigate = useNavigate();

  const data = {
    shortCuts: {
      title: 'Quick Access',
      data: [
        {
          label: 'Payers',
          redirect: '/payers',
          hasPermission: services?.view,
        },
        {
          label: 'Policies',
          redirect: '/insurance/policy',
          hasPermission: packages?.view,
        },
      ],
    },
    reportsAndMasters: [
      {
        title: 'Payers & Policies',
        data: [
          {
            label: 'Sellings',
            hasPermission: services?.view,
            child: [
              {
                title: 'Payers',
                redirect: '/payers',
                hasPermission: services?.view,
              },
              {
                title: 'Policies',
                redirect: '/insurance/policy',
                hasPermission: packages?.view,
              },
              {
                title: 'creditors',
                redirect: '/credits',
                hasPermission: packages?.view,
              },
            ],
          },
        ],
      },
      {
        title: 'Nphies',
        data: [
          {
            label: '',
            hasPermission: true,
            child: [
              {
                title: 'Eligibility',
                redirect: '/nphies/eligibility-list',
                hasPermission: true,
              },
              {
                title: 'Preauthorization',
                redirect: '/nphies/preauthorization-list',
                hasPermission: true,
              },
            ],
          },
        ],
      },
    ],
  };

  return (
    <Page title="Tabebek | Insurance">
      <Box sx={boxWrapper}>
        {/* Shortcuts Section */}
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TitleWrapper>
              <HeadTitle>{data.shortCuts.title}</HeadTitle>
            </TitleWrapper>
          </Grid>
          {data?.shortCuts?.data?.map((item, index) => (
            <PermissionsGate access={item.hasPermission} key={index}>
              <Grid item xs={12} sm={6} md={4} lg={3}>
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

        {/* Reports and Masters: Single Row for All Sections */}
        <Grid container spacing={2} marginTop>
          {data.reportsAndMasters.map((section, sectionIndex) =>
            section.data.map((item, itemIndex) => (
              <PermissionsGate access={item.hasPermission} key={`${sectionIndex}-${itemIndex}`}>
                <Grid item xs={12} sm={6} md={4} lg={3}>
                  <TitleWrapper>
                    <HeadTitle>{section.title}</HeadTitle>
                  </TitleWrapper>

                  {/* Optional label like "Sellings" */}
                  {item.label && (
                    <Box
                      sx={{
                        display: 'flex',
                        justifyContent: 'flex-start',
                        alignItems: 'center',
                        color: '#7f7f7f',
                        marginBottom: '1rem',
                        marginTop: '1rem',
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
                  )}

                  {/* Child Items */}
                  <Box component="ul">
                    {item.child.map((val, idx) =>
                      val.hasPermission ? (
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Link to={val.redirect} style={{ textDecoration: 'none' }} key={idx}>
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
                              <StarBorderIcon color="primary" />
                              <Typography variant="p">{val.title}</Typography>
                            </Box>
                          </Link>
                          {val.title === 'Eligibility' && (
                            <IconButton
                              onClick={() => navigate('/nphies/eligibility-check')}
                              sx={{ ml: 0.5, width: '1.5625rem', height: '1.5625rem' }}
                            >
                              <Add color="primary" />
                            </IconButton>
                          )}

                          {val.title === 'Preauthorization' && (
                            <IconButton
                              onClick={() => navigate('/nphies/preauthorization')}
                              sx={{ ml: 0.5, width: '1.5625rem', height: '1.5625rem' }}
                            >
                              <Add color="primary" />
                            </IconButton>
                          )}
                        </Box>
                      ) : null
                    )}
                  </Box>
                </Grid>
              </PermissionsGate>
            ))
          )}
        </Grid>
      </Box>
    </Page>
  );
};

export default Insurance;
