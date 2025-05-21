import { Box, Card, CardHeader, Grid, Typography } from '@mui/material';
import styled from '@emotion/styled';
import { ChartColumnSingle } from '../../../../components/chart-view/chart-column-single';

const ChartWrapperStyle = styled('div')(({ theme }) => ({
  position: 'relative',
  height: '100%',
  padding: theme.spacing(0, 2),
}));

const DoctorsByServiceOrders = ({ chartData }) => {
  const c2 = chartData?.doctor_wise_service_order?.map((i) => i?.name);
  const s2 = chartData?.doctor_wise_service_order?.map((i) => i?.total_count);

  return (
    <>
      <Grid item xs={12} sm={6} xl={8}>
        <Card variant="outlined" sx={{ borderRadius: '12px', height: '100%' }}>
          <CardHeader
            title={
              <Box display="flex" justifyContent="space-between" alignItems="center">
                <Typography variant="h6">{'Service Order By Doctors' || ''}</Typography>
              </Box>
            }
          />
          <ChartWrapperStyle>
            <ChartColumnSingle
              chart={{
                categories: c2,
                series: [{ data: s2 }],
                label: 'Doctors',
              }}
            />
          </ChartWrapperStyle>
        </Card>
      </Grid>
    </>
  );
};

export default DoctorsByServiceOrders;
