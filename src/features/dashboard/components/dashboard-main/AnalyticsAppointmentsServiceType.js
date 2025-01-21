import { CardHeader, Card } from '@material-ui/core';
import { Box } from '@mui/material';
import { merge } from 'lodash';
import ReactApexChart from 'react-apexcharts';
import { fNumber } from 'src/utils/formatNumber';
import { BaseOptionChart } from '../../charts';

const CHART_DATA = [{ data: [400, 430, 448, 470, 540, 580, 690, 1100, 1200] }];

const AnalyticsAppointmentsServiceType = () => {
  const chartOptions = merge(BaseOptionChart(), {
    tooltip: {
      marker: { show: false },
      y: {
        formatter: (seriesName) => fNumber(seriesName),
        title: {
          formatter: () => '',
        },
      },
    },
    plotOptions: {
      bar: { horizontal: true, barHeight: '28%', borderRadius: 2 },
    },
    xaxis: {
      categories: [
        'Admin Doctor',
        'Ahmed Abdrabou',
        'Dr. Test',
        'Dr. Zaid',
        'Reception',
        'Abdurhman',
        'Rizwan ullah',
        'Mr. Farook',
        'Tabebek admin',
      ],
      labels: {
        style: {
          fontSize: '12px',
          fontWeight: 'bold',
        },
      },
    },
  });

  return (
    <Card
      sx={{
        boxShadow: '0 0 2px 0 rgba(145, 158, 171, 0.24), 0 16px 32px -4px rgba(145, 158, 171, 0.24)',
        borderRadius: '16px',
      }}
    >
      <CardHeader title="Revenue By Service Type" />
      <Box sx={{ mx: 3 }} dir="ltr">
        <ReactApexChart type="bar" series={CHART_DATA} options={chartOptions} height={364} />
      </Box>
    </Card>
  );
};

export default AnalyticsAppointmentsServiceType;
