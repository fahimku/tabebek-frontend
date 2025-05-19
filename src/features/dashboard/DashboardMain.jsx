import { Box, Grid, Skeleton, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { AnalyticsWeeklySales } from './components/dashboard-main';
import AnalyticsNewUsers from './components/dashboard-main/AnalyticsNewUsers';
import AnalyticsItemOrders from './components/dashboard-main/AnalyticsItemOrders';
import AnalyticsBugReports from './components/dashboard-main/AnalyticsBugReports';
import AnalyticsCurrentVisits from './components/dashboard-main/AnalyticsCurrentVisits';
import { useDispatch, useSelector } from 'react-redux';
import { GetDashboardOverview } from './config/DashboardApi';
import { useRef } from 'react';
import AnalyticsSchedualeHours from './components/dashboard-main/AnalyticsSchedualeHours';
import AnalyticstotalInvoice from './components/dashboard-main/AnlayticsTotalInvoice';
import AnalyticsTotalPayment from './components/dashboard-main/AnalyticsTotalPayment';
import AnalyticsClinicalNotes from './components/dashboard-main/AnalyticsClinicalNotes';
import { useNavigate } from 'react-router-dom';
import ApptSingleBarChart from './components/dashboard-main/ApptSingleBarChart';
import moment from 'moment';
import Loading from 'src/components/Loading';

const DashboardMain = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef();
  const navigate = useNavigate();
  const { dashboardObj } = useSelector((state) => state.DashboardSlice);
  const { userData } = useSelector((state) => state.AuthSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const buInfo = logedinBusinessunitList?.length > 0 ? logedinBusinessunitList[0] : null;

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (userData?.user_settings?.is_practitioner) {
      navigate('/doctor-dashboard');
    } else {
      if (buInfo?.id) {
        setLoading(true);
        if (fetchRef.current) return;
        fetchRef.current = true;
        const body = {
          business_unit_id: buInfo?.id || '',
          start_date: moment(new Date()).format('DD-MM-YYYY'),
          end_date: moment(new Date()).format('DD-MM-YYYY'),
        };
        dispatch(GetDashboardOverview(body))
          .unwrap()
          .then(({ data }) => {
            setLoading(false);
          });
      }
    }
  }, [buInfo?.id]);

  return (
    <>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          flexWrap: 'wrap',
          paddingBottom: '1rem',
          paddingTop: '1rem',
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
      <Grid container spacing={3}>
        {loading ? (
          <Grid item xs={12} sm={6} lg={3} xl={2}>
            <Loading text="Loading" />{' '}
          </Grid>
        ) : (
          <>
            <Grid item xs={12} sm={6} lg={3} xl={2}>
              <AnalyticstotalInvoice dataObj={dashboardObj?.total_revenue} />
            </Grid>
            <Grid item xs={12} sm={6} lg={3} xl={2}>
              <AnalyticsWeeklySales dataObj={dashboardObj?.total_invoice} />
            </Grid>
            <Grid item xs={12} sm={6} lg={3} xl={2}>
              <AnalyticsNewUsers dataObj={dashboardObj?.total_receipt} />
            </Grid>
            <Grid item xs={12} sm={6} lg={3} xl={2}>
              <AnalyticsBugReports dataObj={dashboardObj?.total_speciality} />
            </Grid>
            <Grid item xs={12} sm={6} lg={3} xl={2}>
              <AnalyticsItemOrders dataObj={dashboardObj?.total_specialist} />
            </Grid>
            <Grid item xs={12} sm={6} lg={3} xl={2}>
              <AnalyticsTotalPayment dataObj={dashboardObj?.total_appointments} />
            </Grid>
            <ApptSingleBarChart chartData={dashboardObj || null} />

            <Grid item xs={12} md={6} lg={4}>
              <AnalyticsSchedualeHours dataList={dashboardObj} />
            </Grid>

            <Grid item xs={12} md={6} lg={4}>
              {dashboardObj && <AnalyticsCurrentVisits dataList={dashboardObj} />}
            </Grid>

            <Grid item xs={12} md={6} lg={4}>
              {dashboardObj && <AnalyticsClinicalNotes dataList={dashboardObj} />}
            </Grid>
          </>
        )}
      </Grid>
    </>
  );
};

export default DashboardMain;
