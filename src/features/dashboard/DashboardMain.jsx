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
import { GetDashboardOverview, ManageApptAtt, SubmitApptAtt } from './config/DashboardApi';
import { useRef } from 'react';
import { boxWrapper } from 'src/services/shared/sharedStyle';
import axios from 'axios';
// import AdapterJalali from './HijriDatePicker';
// import Demo from 'src/components/form/Demo/Demo';
// import TestUse from 'src/fireBase/TestUse';
import AnalyticsTasks from './components/dashboard-main/AnalyticsTasks';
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

  const handleClickd = () => {
    const mBody = {
      start_date: '01-07-2024',
      end_date: '10-07-2024',
    };
    dispatch(ManageApptAtt(mBody)).then(({ data }) => {
      if (data?.success) {
        console.log({ data });
        var atts = [];
        data?.data?.map((i) => {
          atts.push({
            appointment_id: i?.appointment_id,
            business_unit_id: i?.business_unit_id,
            patient_id: i?.patient_id,
            staff_id: i?.staff_id,
            template_id: i?.appointment_id,
            create_date: i?.create_date,
            created_at: i?.created_at,
          });
        });
        return;
        const sBody = {
          attendances: [
            {
              appointment_id: 33628,
              business_unit_id: 77,
              patient_id: 21556,
              staff_id: 21556,
              template_id: 12,
              create_date: '2024-07-09 10:15:38',
              created_at: '2024-07-09 10:15:38',
              content: {
                sections: [
                  {
                    id: '0f31a030-0501-479a-b093-3f916615d02f',
                    questionTitle: 'Test',
                    questionTitleArabic: null,
                    questionDescriptionArabic: null,
                    longText: null,
                    longTextArabic: null,
                    isShowQuestionDesc: false,
                    qType: 'Short Text',
                    isRequired: false,
                    questionAns: 'cxxdgdsf',
                    isShowDetail: false,
                    details: null,
                    detailsArabic: null,
                    termsAndConditions: null,
                    termsAndConditionsArabic: null,
                    alignmentRdoOrChbx: 'horizontal',
                    alignmentRdoOrChbxClmns: 3,
                    checkBoxContent: [
                      {
                        id: 'a15393b4-9bbc-458c-b7ea-18bba010a9f7',
                        isAdd: true,
                        value: null,
                        valueArabic: null,
                        valueAns: false,
                      },
                    ],
                  },
                ],
              },
            },
            {
              appointment_id: 33771,
              business_unit_id: 77,
              patient_id: 21756,
              staff_id: 21756,
              template_id: 12,
              create_date: '2024-07-09 13:37:51',
              created_at: '2024-07-09 13:37:51',
              content: {
                sections: [
                  {
                    id: '0f31a030-0501-479a-b093-3f916615d02f',
                    questionTitle: 'Test',
                    questionTitleArabic: null,
                    questionDescriptionArabic: null,
                    longText: null,
                    longTextArabic: null,
                    isShowQuestionDesc: false,
                    qType: 'Short Text',
                    isRequired: false,
                    questionAns: 'cxxdgdsf',
                    isShowDetail: false,
                    details: null,
                    detailsArabic: null,
                    termsAndConditions: null,
                    termsAndConditionsArabic: null,
                    alignmentRdoOrChbx: 'horizontal',
                    alignmentRdoOrChbxClmns: 3,
                    checkBoxContent: [
                      {
                        id: 'a15393b4-9bbc-458c-b7ea-18bba010a9f7',
                        isAdd: true,
                        value: null,
                        valueArabic: null,
                        valueAns: false,
                      },
                    ],
                  },
                ],
              },
            },
          ],
        };
        dispatch(SubmitApptAtt(sBody));
      }
    });
  };

  return (
    <>
      {/* <button onClick={() => handleClickd()}>click</button> */}
      {/* <Demo /> */}
      {/* <TestUse /> */}
      {/* <AdapterJalali /> */}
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
    </>
  );
};

export default DashboardMain;
