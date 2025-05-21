import { Box, Card, CardHeader, Grid, Typography } from '@mui/material';
import styled from '@emotion/styled';
import { ChartColumnSingle } from '../../../../components/chart-view/chart-column-single';

const ChartWrapperStyle = styled('div')(({ theme }) => ({
  position: 'relative',
  height: '100%',
  padding: theme.spacing(0, 2),
}));

const RoleWiseUsers = ({ chartData }) => {
  const c2 = chartData?.role_wise_users?.map((i) => i?.role);
  const s2 = chartData?.role_wise_users?.map((i) => i?.total_count);

  return (
    <>
      <Grid item xs={12} sm={6} xl={8}>
        <Card variant="outlined" sx={{ borderRadius: '12px', height: '100%' }}>
          <CardHeader
            title={
              <Box display="flex" justifyContent="space-between" alignItems="center">
                <Typography variant="h6">{'Users By Roles' || ''}</Typography>
              </Box>
            }
          />
          <ChartWrapperStyle>
            <ChartColumnSingle
              chart={{
                categories: c2,
                series: [{ data: s2 }],
                label: 'Roles',
              }}
            />
          </ChartWrapperStyle>
        </Card>
      </Grid>
    </>
  );
};

export default RoleWiseUsers;
