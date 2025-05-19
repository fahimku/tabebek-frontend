import { Box, Card, CardHeader, Grid, Typography } from '@mui/material';
import styled from '@emotion/styled';
import { ChartColumnSingle } from '../../../../components/chart-view/chart-column-single';

const ChartWrapperStyle = styled('div')(({ theme }) => ({
  position: 'relative',
  height: '100%',
  padding: theme.spacing(0, 2),
}));

const ApptSingleBarChart = ({ chartData }) => {
  // service type
  const c1 = chartData?.appointment_by_service_type?.map((i) => i?.name);
  const s1 = chartData?.appointment_by_service_type?.map((i) => i?.total_count);
  // by doctor
  const c2 = chartData?.appointment_by_doctor?.map((i) => i?.name);
  const s2 = chartData?.appointment_by_doctor?.map((i) => i?.total_count);
  // by speciality
  const c3 = chartData?.appointment_by_specialities?.map((i) => i?.name);
  const s3 = chartData?.appointment_by_specialities?.map((i) => i?.total_count);

  const listArr = [
    {
      title: 'Appointments By Service Type',
      isShow: chartData?.appointment_by_service_type?.length > 0,
    },
    {
      title: 'Appointments By Doctors',
      isShow: chartData?.appointment_by_doctor?.length > 0,
    },
    {
      title: 'Appointments By Speciality',
      isShow: chartData?.appointment_by_specialities?.length > 0,
    },
  ];

  return (
    <>
      {listArr?.map((item, index) => {
        var c = index === 0 ? c1 || [] : index === 1 ? c2 || [] || [] : c3;
        var s = index === 0 ? s1 || [] : index === 1 ? s2 || [] : s3 || [];
        return (
          item?.isShow && (
            <Grid item xs={12} md={6} lg={4}>
              <Card variant="outlined" sx={{ borderRadius: '12px', height: '100%' }}>
                <CardHeader
                  title={
                    <Box display="flex" justifyContent="space-between" alignItems="center">
                      <Typography variant="h6">{item?.title || ''}</Typography>
                    </Box>
                  }
                />
                <ChartWrapperStyle>
                  <ChartColumnSingle
                    chart={{
                      categories: c,
                      series: [{ data: s }],
                    }}
                  />
                </ChartWrapperStyle>
              </Card>
            </Grid>
          )
        );
      })}
    </>
  );
};

export default ApptSingleBarChart;
