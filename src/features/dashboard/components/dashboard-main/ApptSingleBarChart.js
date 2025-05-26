import { Box, Card, CardHeader, Typography } from '@mui/material';
import styled from '@emotion/styled';
import { ChartColumnSingle } from '../../../../components/chart-view/chart-column-single';

const ChartWrapperStyle = styled('div')(({ theme }) => ({
  position: 'relative',
  height: '100%',
  padding: theme.spacing(0, 2),
}));

const ApptSingleBarChart = ({ chartData }) => {
  const c2 = chartData?.appointment_by_doctor?.map((i) => i?.name);
  const s2 = chartData?.appointment_by_doctor?.map((i) => i?.total_count);

  return (
    <>
      <Card variant="outlined" sx={{ borderRadius: '12px', height: '100%' }}>
        <CardHeader
          title={
            <Box display="flex" justifyContent="space-between" alignItems="center">
              <Typography variant="h6">{'Appointments By Doctors' || ''}</Typography>
            </Box>
          }
        />
        <ChartWrapperStyle>
          <ChartColumnSingle
            chart={{
              categories: c2,
              series: [{ data: s2 }],
              label: 'Counts',
            }}
          />
        </ChartWrapperStyle>
      </Card>
    </>
  );
};

export default ApptSingleBarChart;
