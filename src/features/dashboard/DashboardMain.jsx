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
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { userData, roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const {
    main_dashboard_total_revenue,
    main_dashboard_total_invoices,
    main_dashboard_total_receipts,
    main_dashboard_total_specialities,
    main_dashboard_total_specialist,
    main_dashboard_total_appointments,
    main_dashboard_appointment_by_service_type,
    main_dashboard_appointment_by_doctor,
    main_dashboard_appointment_by_Speciality,
    main_dashboard_scheduled_booked_hours,
    main_dashboard_patients_by_nationality,
    main_dashboard_patients_by_gender,
    main_dashboard_revenue_by_classification,
    main_dashboard_revenue_by_doctor,
    main_dashboard_revenue_by_speciality,
    main_dashboard_total_sessions,
    main_dashboard_appointment_by_clinical_notes,
    main_dashboard_appointment_by_bill_type,
    main_dashboard_appointment_by_status,
    main_dashboard_patients_file_completion,
  } = roleHasPermissionList;
  const isPByGender = main_dashboard_patients_by_nationality?.view || main_dashboard_patients_by_gender?.view;
  const isPFileComplition = main_dashboard_patients_file_completion?.view;
  const isApptClinicalBox =
    main_dashboard_appointment_by_clinical_notes?.view ||
    main_dashboard_appointment_by_bill_type?.view ||
    main_dashboard_appointment_by_status?.view;
  const isApptByDoc = main_dashboard_appointment_by_doctor?.view;
  const isApptBySTypeBox =
    main_dashboard_appointment_by_service_type?.view || main_dashboard_appointment_by_Speciality?.view;
  const isRevenuBySpBox = main_dashboard_revenue_by_classification?.view || main_dashboard_revenue_by_speciality?.view;
  const isRevenuByDocBox = main_dashboard_revenue_by_doctor?.view;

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
      isShow: main_dashboard_total_revenue?.view,
      count: dashboardObj?.total_revenue,
    },
    {
      title: 'Total Invoices',
      bgClr: '#D3FCD2',
      isShow: main_dashboard_total_invoices?.view,
      count: dashboardObj?.total_invoice,
    },
    {
      title: 'Total Receipts',
      bgClr: '#61F3F3',
      isShow: main_dashboard_total_receipts?.view,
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
      isShow: main_dashboard_total_specialities?.view,
      count: dashboardObj?.total_speciality,
    },
    {
      title: 'Total Specialists',
      bgClr: '#FFAC82',
      isShow: main_dashboard_total_specialist?.view,
      count: dashboardObj?.total_specialist,
    },
    {
      title: 'Total Appointments',
      bgClr: '#FFAC82',
      isShow: main_dashboard_total_appointments?.view,
      count: dashboardObj?.total_appointments,
    },
  ];
  const dashboardComponents = [
    {
      gridSize: { xs: 12, sm: 6, xl: 4 },
      isVisible: isPByGender,
      component: <PatientByGenderAndCountry chartData={dashboardObj || null} />,
    },
    {
      gridSize: { xs: 12, sm: 6, xl: 4 },
      isVisible: isPFileComplition,
      component: <PatientFileCompletion chartData={dashboardObj} />,
    },
    {
      gridSize: { xs: 12, sm: 6, xl: 4 },
      isVisible: isApptClinicalBox,
      component: <AnalyticsClinicalNotes chartData={dashboardObj} />,
    },
    {
       gridSize: { xs: 12, sm: 6, xl: 4 },
      isVisible: isApptByDoc,
      component: <ApptSingleBarChart chartData={dashboardObj || null} />,
    },
    {
      gridSize: { xs: 12, sm: 6, xl: 4 },
      isVisible: isApptBySTypeBox,
      component: <ApptByServiceTypeAndSpeciality chartData={dashboardObj || null} />,
    },
    {
      gridSize: { xs: 12, sm: 6, xl: 4 },
      isVisible: isRevenuBySpBox,
      component: <RevenueBySpecialityAndClassification chartData={dashboardObj || null} />,
    },
    {
       gridSize: { xs: 12, sm: 6, xl: 4 },
      isVisible: isRevenuByDocBox,
      component: <RevenueByDoctors chartData={dashboardObj || null} />,
    },
    {
       gridSize: { xs: 12, sm: 6, xl: 4 },
      isVisible: true,
      component: <SpecialityWiseInvAndGenderDoc chartData={dashboardObj || null} />,
    },
    {
      gridSize: { xs: 12, sm: 6, xl: 4 },
      isVisible: true,
      component: <SpecialityWiseDoctors chartData={dashboardObj || null} />,
    },
    {
       gridSize: { xs: 12, sm: 6, xl: 4 },
      isVisible: true,
      component: <RoleWiseUsers chartData={dashboardObj || null} />,
    },
    {
      gridSize: { xs: 12, sm: 6, xl: 4 },
      isVisible: true,
      component: <GenderWiseUsers chartData={dashboardObj || null} />,
    },
    {
       gridSize: { xs: 12, sm: 6, xl: 4 },
      isVisible: true,
      component: <DoctorsByServiceOrders chartData={dashboardObj || null} />,
    },
    {
      gridSize: { xs: 12, sm: 6, xl: 4 },
      isVisible: true,
      component: <ServiceOrderStatuses chartData={dashboardObj || null} />,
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
      <Grid container spacing={2}>
        {loading ? (
          <Grid item xs={12}>
            {/* <Loading text="Loading" /> */}
          </Grid>
        ) : (
          <>
            <Grid item xs={12}>
              <Grid container spacing={3}>
                {arr?.map((item, index) => {
                  return (
                    item?.isShow && (
                      <Grid item xs={12} sm={6} lg={3} xl={2} key={index + 1}>
                        <TotalCountSummary
                          title={item?.title || ''}
                          icon={`static/assets/icons/courses/ic-courses-progress.svg`}
                          bgClr={item?.bgClr}
                          total={item?.count}
                        />
                      </Grid>
                    )
                  );
                })}
              </Grid>
            </Grid>
            {dashboardObj &&
              dashboardComponents
                .filter((item) => item?.isVisible)
                .map(({ gridSize, component }, index) => (
                  <Grid item key={`comp${index}`} {...gridSize}>
                    {component}
                  </Grid>
                ))}

            {/* <Grid item xs={12} md={6} lg={4}>
              {dashboardObj && <AnalyticsAppointmentsServiceType chartData={dashboardObj} />}
            </Grid> */}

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
