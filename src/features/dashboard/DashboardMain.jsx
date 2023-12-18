import { Box, Grid, Skeleton, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { AnalyticsWeeklySales } from './components/dashboard-main';
import AnalyticsNewUsers from './components/dashboard-main/AnalyticsNewUsers';
import AnalyticsItemOrders from './components/dashboard-main/AnalyticsItemOrders';
import AnalyticsBugReports from './components/dashboard-main/AnalyticsBugReports';
// import AnalyticsWebsiteVisits from './components/dashboard-main/AnalyticsWebsiteVisits';
// import AnalyticsCurrentVisits from './components/dashboard-main/AnalyticsCurrentVisits';
// import AnalyticsConversionRates from './components/dashboard-main/AnalyticsConversionRates';
// import AnalyticsCurrentSubject from './components/dashboard-main/AnalyticsCurrentSubject';
// import AnalyticsNewsUpdate from './components/dashboard-main/AnalyticsNewsUpdate';
// import AnalyticsOrderTimeline from './components/dashboard-main/AnalyticsOrderTimeline';
// import AnalyticsTrafficBySite from './components/dashboard-main/AnalyticsTrafficBySite';
import { useDispatch, useSelector } from 'react-redux';
import { GetDashboardOverview } from './config/DashboardApi';
import { useRef } from 'react';
// import AdapterJalali from './HijriDatePicker';
// import Demo from 'src/components/form/Demo/Demo';
// import TestUse from 'src/fireBase/TestUse';
// import AnalyticsTasks from './components/dashboard-main/AnalyticsTasks';

const DashboardMain = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef();
  const { dashboardOverviewList } = useSelector((state) => state.DashboardSlice);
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
      <Box sx={{ pb: 3 }}>
        <Typography variant="h6" fontWeight={600}>
          Hi, Welcome back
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
          {/*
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
        </Grid> */}

          {/* <Grid item xs={12} md={6} lg={8}>
          <AnalyticsTasks />
        </Grid> */}
        </Grid>
      )}
    </>
  );
};

export default DashboardMain;
