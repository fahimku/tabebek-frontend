import { Box, Grid, Skeleton, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { GetDashboardOverview } from './config/DashboardApi';
import { useRef } from 'react';
import AnalyticsClinicalNotes from './components/dashboard-main/AnalyticsClinicalNotes';
import { useNavigate } from 'react-router-dom';
import ApptSingleBarChart from './components/dashboard-main/ApptSingleBarChart';
import RoleWiseUsers from './components/dashboard-main/RoleWiseUsers';
import DoctorsByServiceOrders from './components/dashboard-main/DoctorsByServiceOrders';
import RevenueByDoctors from './components/dashboard-main/RevenueByDoctors';
import moment from 'moment';
import Loading from 'src/components/Loading';
import ApptByServiceTypeAndSpeciality from './components/dashboard-main/ApptByServiceTypeAndSpeciality';
import RevenueBySpecialityAndClassification from './components/dashboard-main/RevenueBySpecialityAndClassification';
import TotalCountSummary from './components/dashboard-main/TotalCountSummary';
import PatientByGenderAndCountry from './components/dashboard-main/PatientByGenderAndCountry';
import GenderWiseUsers from './components/dashboard-main/GenderWiseUsers';
import SpecialityWiseInvAndGenderDoc from './components/dashboard-main/SpecialityWiseInvAndGenderDoc';
import PatientFileCompletion from './components/dashboard-main/PatientFileCompletion';
import SpecialityWiseDoctors from './components/dashboard-main/SpecialityWiseDoctors';
import ServiceOrderStatuses from './components/dashboard-main/ServiceOrderStatuses';

const DashboardMain = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef();
  const navigate = useNavigate();
  // const { dashboardObj } = useSelector((state) => state.DashboardSlice);
  const { userData } = useSelector((state) => state.AuthSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const buInfo = logedinBusinessunitList?.length > 0 ? logedinBusinessunitList[0] : null;

  const [loading, setLoading] = useState(false);
  const [dashboardObj, setDashboardObj] = useState(null);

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
            setDashboardObj(data?.data);
            setLoading(false);
          });
      }
    }
  }, [buInfo?.id]);

  const arr = [
    {
      title: 'Total Revenue',
      bgClr: '#FFAB00',
      count: dashboardObj?.total_revenue,
    },
    {
      title: 'Total Invoices',
      bgClr: '#D3FCD2',
      count: dashboardObj?.total_invoice,
    },
    {
      title: 'Total Receipts',
      bgClr: '#61F3F3',
      count: dashboardObj?.total_receipt,
    },
    // {
    //   title: 'Total Pay Receipts',
    //   bgClr: '#61F3F3',
    //   count: dashboardObj?.total_pay_receipt,
    // },
    {
      title: 'Total Specialities',
      bgClr: '#C684FF',
      count: dashboardObj?.total_speciality,
    },
    {
      title: 'Total Specialists',
      bgClr: '#FFAC82',
      count: dashboardObj?.total_specialist,
    },
    {
      title: 'Total Appointments',
      bgClr: '#FFAC82',
      count: dashboardObj?.total_appointments,
    },
  ];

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
          <Grid item xs={12}>
            {/* <Loading text="Loading" /> */}
          </Grid>
        ) : (
          <>
            <Grid item xs={12}>
              <Grid container spacing={3}>
                {arr?.map((item) => {
                  return (
                    <Grid item xs={12} sm={6} lg={3} xl={2}>
                      <TotalCountSummary
                        title={item?.title || ''}
                        icon={`static/assets/icons/courses/ic-courses-progress.svg`}
                        bgClr={item?.bgClr}
                        total={item?.count}
                      />
                    </Grid>
                  );
                })}
              </Grid>
            </Grid>
            <Grid item xs={12} md={6} xl={4}>
              {dashboardObj && <PatientByGenderAndCountry chartData={dashboardObj || null} />}
            </Grid>
            <Grid item xs={12} md={6} xl={4}>
              {dashboardObj && <PatientFileCompletion chartData={dashboardObj} />}
            </Grid>

            <Grid item xs={12} md={6} xl={4}>
              {dashboardObj && <AnalyticsClinicalNotes chartData={dashboardObj} />}
            </Grid>

            {/* <Grid item xs={12} md={6} lg={4}>
              {dashboardObj && <AnalyticsAppointmentsServiceType chartData={dashboardObj} />}
            </Grid> */}
            {dashboardObj && <ApptSingleBarChart chartData={dashboardObj || null} />}
            <Grid item xs={12} sm={6} xl={4}>
              {dashboardObj && <ApptByServiceTypeAndSpeciality chartData={dashboardObj || null} />}
            </Grid>
            <Grid item xs={12} sm={6} xl={4}>
              {dashboardObj && <RevenueBySpecialityAndClassification chartData={dashboardObj || null} />}
            </Grid>
            {dashboardObj && <RevenueByDoctors chartData={dashboardObj || null} />}
            <Grid item xs={12} sm={6} xl={8}>
              {dashboardObj && <SpecialityWiseInvAndGenderDoc chartData={dashboardObj || null} />}
            </Grid>
            <Grid item xs={12} sm={6} xl={4}>
              {dashboardObj && <SpecialityWiseDoctors chartData={dashboardObj || null} />}
            </Grid>
            {dashboardObj && <RoleWiseUsers chartData={dashboardObj || null} />}
            <Grid item xs={12} sm={6} xl={4}>
              {dashboardObj && <GenderWiseUsers chartData={dashboardObj || null} />}
            </Grid>
            {dashboardObj && <DoctorsByServiceOrders chartData={dashboardObj || null} />}
            <Grid item xs={12} sm={6} xl={4}>
              {dashboardObj && <ServiceOrderStatuses chartData={dashboardObj || null} />}
            </Grid>

            {/* <Grid item xs={12} md={6} lg={4}>
              <AnalyticsSchedualeHours dataList={dashboardObj} />
            </Grid> */}
          </>
        )}
      </Grid>
    </>
  );
};

export default DashboardMain;
