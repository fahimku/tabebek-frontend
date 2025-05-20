import { Box, Card, alpha } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import CardHeader from '@mui/material/CardHeader';

import { fNumber } from 'src/utils/format-number';

import { Chart, useChart } from 'src/components/chart';

// ----------------------------------------------------------------------

export default function PatientFileCompletion({ chartData }) {
  const theme = useTheme();

  const total = chartData?.patients_file_completion?.total_patient_file || 0;
  const completedFiles = chartData?.patients_file_completion?.total_patient_complete_file || 0;
  const inCompletedFiles = total - completedFiles || 0;

  var series = [
    { label: 'Completed files', value: completedFiles },
    { label: 'Incomplete Files', value: inCompletedFiles },
  ];

  const chartColors = [theme.palette.primary.light, theme.palette.primary.main];

  const chartOptions = useChart({
    chart: { sparkline: { enabled: true } },
    stroke: { width: 0 },
    fill: {
      type: 'gradient',
      gradient: {
        colorStops: [
          { offset: 0, color: chartColors[0], opacity: 1 },
          { offset: 100, color: chartColors[1], opacity: 1 },
        ],
      },
    },
    plotOptions: {
      radialBar: {
        hollow: { margin: -20 },
        track: {
          margin: -20,
          background: alpha(theme.palette.grey[500], 0.08),
          //  varAlpha(theme.vars.palette.grey['500Channel'], 0.08)
        },
        dataLabels: {
          name: { offsetY: -12 },
          value: { offsetY: 6 },
          total: { label: 'Patient Files', formatter: () => fNumber(total) },
        },
      },
    },
  });

  return (
    <Card variant="outlined" sx={{ height: '100%', borderRadius: '12px' }}>
      <CardHeader title="Patients File Completion" sx={{ mb: 5 }} />

      <Chart
        type="radialBar"
        series={[completedFiles]}
        options={chartOptions}
        sx={{ mx: 'auto', width: 240, height: 240 }}
      />

      <Box
        sx={{
          p: 5,
          gap: 2,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {series?.map((item) => (
          <Box
            key={item?.label}
            sx={{
              gap: 1,
              display: 'flex',
              alignItems: 'center',
              typography: 'subtitle2',
            }}
          >
            <Box
              sx={{
                width: 16,
                height: 16,
                borderRadius: 0.75,
                background: alpha(theme.palette.grey[500], 0.16),
                ...(item?.label === 'Completed files' && { bgcolor: chartColors[1] }),
              }}
            />
            <Box sx={{ color: 'text.secondary', flexGrow: 1 }}>{item?.label}</Box>
            {item?.value} Patients
          </Box>
        ))}
      </Box>
    </Card>
  );
}
