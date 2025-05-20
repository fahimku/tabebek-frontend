import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import { useTheme, alpha as hexAlpha } from '@mui/material/styles';

import { fNumber } from 'src/utils/format-number';

import { Chart, useChart } from 'src/components/chart';

// ----------------------------------------------------------------------

export default function SpecialityWiseInvCount({ chartData }) {
  const theme = useTheme();

  const chartColors = [theme.palette.primary.dark, hexAlpha(theme.palette.primary.dark, 0.24)];
  var categories = chartData?.speciality_wise_invoice_count?.map((i) => i?.name);
  var series = chartData?.speciality_wise_invoice_count?.map((i) => ({
    name: 'invoice count',
    data: [i?.invoice_count],
  }));

  const chartOptions = useChart({
    colors: chartColors,
    stroke: { width: 2, colors: ['transparent'] },
    tooltip: {
      shared: true,
      intersect: false,
      y: {
        formatter: (value) => fNumber(value),
        title: { formatter: (seriesName) => `${seriesName}: ` },
      },
    },
    xaxis: { categories: categories },
    dataLabels: {
      enabled: true,
      offsetX: -6,
      style: { fontSize: '10px', colors: ['#FFFFFF', theme.palette.text.primary] },
    },
    plotOptions: {
      bar: {
        horizontal: true,
        borderRadius: 2,
        barHeight: '48%',
        dataLabels: { position: 'top' },
      },
    },
  });

  return (
    <Card variant="outlined" sx={{ height: '100%', borderRadius: '12px' }}>
      <CardHeader title="Speciality By Invoice Count" />

      <Chart
        type="bar"
        series={series}
        options={chartOptions}
        slotProps={{ loading: { p: 2.5 } }}
        sx={{
          pl: 1,
          py: 2.5,
          pr: 2.5,
          height: 360,
        }}
      />
    </Card>
  );
}
