import { Box, Card, CardHeader, Grid, Typography } from '@mui/material';
import styled from '@emotion/styled';
import { ChartColumnSingle } from '../../../../components/chart-view/chart-column-single';

const ChartWrapperStyle = styled('div')(({ theme }) => ({
  position: 'relative',
  height: '100%',
  padding: theme.spacing(0, 2),
}));

const ApptByServicetype = ({ chartData }) => {
  // service type
  const c1 = chartData?.appointment_by_service_type?.map((i) => i?.name);
  const s1 = chartData?.appointment_by_service_type?.map((i) => i?.total_count);
  // by doctor
  const c2 = chartData?.appointment_by_doctor?.map((i) => i?.name);
  const s2 = chartData?.appointment_by_doctor?.map((i) => i?.total_count);
  // by speciality
  const c3 = chartData?.appointment_by_specialities?.map((i) => i?.name);
  const s3 = chartData?.appointment_by_specialities?.map((i) => i?.total_count);

  return (
    <>
      {listArr?.map((item, index) => {
        var c = index === 0 ? c1 : index === 1 ? c2 : c3;
        var s = index === 0 ? s1 : index === 1 ? s2 : s3;
        return (
          <Grid item xs={12} md={6} lg={4}>
            <Card variant="outlined" sx={{ borderRadius: '12px', height: '100%' }}>
              <CardHeader
                title={
                  <Box display="flex" justifyContent="space-between" alignItems="center">
                    <Typography variant="h6">{item}</Typography>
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
        );
      })}
    </>
  );
};

export default ApptByServicetype;

const listArr = ['Appointments By Service Type', 'Appointments By Doctors', 'Appointments By Speciality'];
