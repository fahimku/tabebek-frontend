import { Box, Container, Grid, Skeleton, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { AnalyticsWeeklySales } from './components/dashboard-main';
import AnalyticsNewUsers from './components/dashboard-main/AnalyticsNewUsers';
import AnalyticsItemOrders from './components/dashboard-main/AnalyticsItemOrders';
import AnalyticsBugReports from './components/dashboard-main/AnalyticsBugReports';
import AnalyticsWebsiteVisits from './components/dashboard-main/AnalyticsWebsiteVisits';
import AnalyticsCurrentVisits from './components/dashboard-main/AnalyticsCurrentVisits';
import AnalyticsConversionRates from './components/dashboard-main/AnalyticsConversionRates';
import AnalyticsCurrentSubject from './components/dashboard-main/AnalyticsCurrentSubject';
import AnalyticsNewsUpdate from './components/dashboard-main/AnalyticsNewsUpdate';
import AnalyticsOrderTimeline from './components/dashboard-main/AnalyticsOrderTimeline';
import AnalyticsTrafficBySite from './components/dashboard-main/AnalyticsTrafficBySite';
import { useDispatch, useSelector } from 'react-redux';
import { GetDashboardOverview } from './config/DashboardApi';
import { useRef } from 'react';
import { boxWrapper } from 'src/services/shared/sharedStyle';
import axios from 'axios';
// import AdapterJalali from './HijriDatePicker';
// import Demo from 'src/components/form/Demo/Demo';
// import TestUse from 'src/fireBase/TestUse';
import AnalyticsTasks from './components/dashboard-main/AnalyticsTasks';
import Page from 'src/components/Page';
import useSettings from 'src/hooks/useSettings';

const DashboardMain = () => {
  const dispatch = useDispatch();
  const { themeStretch } = useSettings();
  const fetchRef = useRef();
  const { dashboardOverviewList } = useSelector((state) => state.DashboardSlice);
  const { userData } = useSelector((state) => state.AuthSlice);
  // const { fireBaseData } = useSelector((state) => state.AuthSlice);
  // console.log(fireBaseData);

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    if (fetchRef.current) return;
    fetchRef.current = true;
    dispatch(GetDashboardOverview())
      .unwrap()
      .then(({ data }) => {
        setLoading(false);
      });
  }, []);

  return (
    <>
      {/* <Demo /> */}
      {/* <TestUse /> */}
      {/* <AdapterJalali /> */}
      <Page title="Tabebek | Dashboard">
        {/* <Container maxWidth={themeStretch ? false : 'xl'}> */}
          <Box sx={boxWrapper}>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                flexWrap: 'wrap',
                paddingBottom: '1rem',
                fontWeight: '600',
                '.text1': {
                  color: '#000',
                },
                '.text2': {
                  margin: '0 5px',
                  fontWeight: 'bold',
                  color: (t) => t?.palette.secondary.main,
                },
              }}
            >
              <Typography variant="h6" className="text1">
                Hi,{' '}
              </Typography>
              <Typography component="h6" className="text2">
                {' '}
                {userData?.name}{' '}
              </Typography>
              <Typography variant="h6" className="text1">
                {' '}
                Welcome back
              </Typography>
            </Box>
            {loading ? (
              <Grid container spacing={2}>
                {[1, 2, 3, 4]?.map((item) => (
                  <Grid item xs={12} sm={6} md={3} key={item}>
                    <Skeleton
                      variant="rectangular"
                      height={250}
                      sx={{
                        borderRadius: '1rem',
                      }}
                    />
                  </Grid>
                ))}
              </Grid>
            ) : (
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6} md={3}>
                  <AnalyticsWeeklySales dataObj={dashboardOverviewList?.appointment_summary} />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <AnalyticsNewUsers dataObj={dashboardOverviewList?.patient_category_summary} />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <AnalyticsItemOrders dataObj={dashboardOverviewList?.doctor_summary} />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <AnalyticsBugReports dataObj={dashboardOverviewList?.speciality_summary} />
                </Grid>

                <Grid item xs={12} md={6} lg={8}>
                  <AnalyticsWebsiteVisits />
                </Grid>

                <Grid item xs={12} md={6} lg={4}>
                  <AnalyticsCurrentVisits />
                </Grid>

                <Grid item xs={12} md={6} lg={8}>
                  <AnalyticsConversionRates />
                </Grid>
                <Grid item xs={12} md={6} lg={4}>
                  <AnalyticsCurrentSubject />
                </Grid>

                <Grid item xs={12} md={6} lg={8}>
                  <AnalyticsNewsUpdate />
                </Grid>

                <Grid item xs={12} md={6} lg={4}>
                  <AnalyticsOrderTimeline />
                </Grid>

                <Grid item xs={12} md={6} lg={4}>
                  <AnalyticsTrafficBySite />
                </Grid>

                {/* <Grid item xs={12} md={6} lg={8}>
          <AnalyticsTasks />
        </Grid> */}
              </Grid>
            )}
          </Box>
        {/* </Container> */}
      </Page>
    </>
  );
};

export default DashboardMain;
