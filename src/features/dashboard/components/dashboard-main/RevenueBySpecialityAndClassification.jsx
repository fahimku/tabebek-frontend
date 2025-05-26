import Card from '@mui/material/Card';
import Divider from '@mui/material/Divider';
import { useTheme } from '@mui/material/styles';
import CardHeader from '@mui/material/CardHeader';

import { fNumber } from 'src/utils/format-number';

import { Chart, useChart, ChartLegends } from 'src/components/chart';
import { useState } from 'react';
import { Box, FormControl, MenuItem, Select } from '@mui/material';
import { useSelector } from 'react-redux';

// ----------------------------------------------------------------------

function getRandomHexColor() {
  // Generates a random hex color like "#a1b2c3"
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, '0')}`;
}

function getUniqueRandomColors(count) {
  const generated = new Set();

  while (generated.size < count) {
    const color = getRandomHexColor();
    generated.add(color);
  }

  return Array.from(generated);
}

export default function RevenueBySpecialityAndClassification({ chartData }) {
  const theme = useTheme();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { main_dashboard_revenue_by_classification, main_dashboard_revenue_by_speciality } = roleHasPermissionList;
  const selectArr = [
    {
      title: 'Speciality',
      value: 'Speciality',
      isShow: main_dashboard_revenue_by_speciality?.view,
    },
    {
      title: 'Classification',
      value: 'Classification',
      isShow: main_dashboard_revenue_by_classification?.view,
    },
  ];
  const [selectedFilter, setSelectedFilter] = useState(() => {
    const firstVisible = selectArr.find((item) => item.isShow);
    return firstVisible ? firstVisible.value : '';
  });

  var c1 = [];
  var s1 = [];
  if (selectedFilter === 'Classification') {
    // Classification
    c1 = chartData?.revenue_by_classification?.map((i) => i?.classification);
    s1 = chartData?.revenue_by_classification?.map((i) => i?.total_net_amount);
  } else {
    // by speciality
    c1 = chartData?.revenue_by_speciality?.map((i) => i?.name);
    s1 = chartData?.revenue_by_speciality?.map((i) => i?.total_net_amount);
  }

  const chartColors = getUniqueRandomColors(s1?.length);
  // [
  //   theme.palette.primary.main,
  //   theme.palette.warning.light,
  //   theme.palette.info.dark,
  //   theme.palette.error.main,
  // ];

  const chartOptions = useChart({
    chart: { sparkline: { enabled: true } },
    colors: chartColors,
    labels: c1 || [],
    stroke: { width: 0 },
    dataLabels: { enabled: true, dropShadow: { enabled: false } },
    tooltip: {
      y: {
        formatter: (value) => fNumber(value),
        title: { formatter: (seriesName) => `${seriesName}` },
      },
    },
    plotOptions: { pie: { donut: { labels: { show: false } } } },
    ...(c1 || ['123']),
  });

  const handleFilterChange = (event) => {
    setSelectedFilter(event.target.value);
  };

  return (
    <Card variant="outlined" sx={{ height: '100%', borderRadius: '12px' }}>
      <CardHeader
        title={
          <Box display="flex" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={2}>
            <Box>Revenue By {selectedFilter === 'Classification' ? 'Classification' : 'Speciality'}</Box>
            <FormControl variant="outlined" size="small">
              <Select value={selectedFilter} onChange={handleFilterChange} sx={{ minWidth: 120 }}>
                {selectArr?.map((item) => {
                  return item?.isShow && <MenuItem value={item?.value}>{item?.title}</MenuItem>;
                })}
              </Select>
            </FormControl>
          </Box>
        }
      />
      {selectedFilter === 'Classification' && (
        <Chart
          type="pie"
          series={s1 || []}
          options={chartOptions}
          sx={{
            my: 6,
            mx: 'auto',
            width: { xs: 240, xl: 260 },
            height: { xs: 240, xl: 260 },
          }}
        />
      )}
      {selectedFilter === 'Speciality' && (
        <Chart
          type="pie"
          series={s1 || []}
          options={chartOptions}
          sx={{
            my: 6,
            mx: 'auto',
            width: { xs: 240, xl: 260 },
            height: { xs: 240, xl: 260 },
          }}
        />
      )}

      <Divider sx={{ borderStyle: 'dashed' }} />

      <ChartLegends
        labels={chartOptions?.labels}
        colors={chartOptions?.colors}
        sx={{ p: 3, justifyContent: 'center' }}
      />
    </Card>
  );
}
