import { merge } from 'lodash';
import React, { useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import { Box, Card, CardHeader, MenuItem, Select, FormControl, Grid, Typography, IconButton } from '@material-ui/core';
import { Info } from '@mui/icons-material';
import styled from '@emotion/styled';
import { HtmlTooltip } from 'src/services/shared/sharedStyle';
import { fNumber } from 'src/utils/formatNumber';
import { BaseOptionChart } from '../../charts';

const ChartWrapperStyle = styled('div')(({ theme }) => ({
  position: 'relative',
  height: '100%',
  padding: theme.spacing(0, 2),
  '& .apexcharts-canvas svg': {
    height: 'auto !important',
    overflow: 'visible',
  },
  '& .apexcharts-legend': {
    padding: theme.spacing(4, 0),
    borderTop: `solid 1px ${theme.palette.divider}`,
    position: 'relative !important',
    justifyContent: 'center !important',
    bottom: '16px !important',
    height: 48,
  },
}));

const filterOptions = {
  serviceType: {
    key: 'appointment_by_service_type',
    title: 'Appointments By Service Type',
  },
  doctors: {
    key: 'appointment_by_doctor',
    title: 'Appointments By Doctors',
  },
  speciality: {
    key: 'appointment_by_specialities',
    title: 'Appointments By Speciality',
  },
};

export default function AnalyticsAppointmentBySpeciality({ dataList }) {
  const [selectedFilter, setSelectedFilter] = useState('serviceType');

  const { key, title } = filterOptions[selectedFilter];
  const chartData = (dataList?.[key] || []).reduce(
    (acc, item) => {
      acc.categories.push(item?.name);
      acc.data.push(item?.total_count);
      acc.colors.push(item?.font_colour);
      return acc;
    },
    { categories: [], data: [], colors: [] }
  );

  const totalAppointments = chartData?.data?.reduce((sum, val) => sum + val, 0);

  console.log({ SDf: chartData?.categories });

  const chartOptions = merge(BaseOptionChart(), {
    colors: chartData?.colors,
    chart: {
      type: 'bar',
      height: 4000,
      animations: {
        enabled: true,
        easing: 'easeinout',
        speed: 800,
      },
    },
    stroke: { colors: ['transparent'] },
    legend: {
      position: 'bottom',
      horizontalAlign: 'center',
      fontSize: '14px',
      labels: { colors: 'text.primary' },
      itemMargin: { horizontal: 10, vertical: 5 },
    },
    dataLabels: {
      enabled: true,
      style: { fontSize: '12px' },
      dropShadow: { enabled: false },
    },
    tooltip: {
      fillSeriesColor: false,
      y: {
        formatter: (val) => fNumber(val),
        title: { formatter: () => '' },
      },
    },
    plotOptions: {
      bar: {
        horizontal: true,
        barHeight: '60%',
        borderRadius: 2,
      },
    },
    xaxis: {
      categories: chartData?.categories,
      labels: {
        style: {
          fontSize: '14px',
          fontWeight: 'bold',
        },
      },
    },
    responsive: [
      {
        breakpoint: 480,
        options: {
          chart: { width: '100%' },
          legend: { fontSize: '12px' },
        },
      },
    ],
  });

  return (
    <Grid item xs={12}>
      <Card variant="outlined" sx={{ height: '100%', borderRadius: '12px' }}>
        <CardHeader
          title={
            <Box display="flex" justifyContent="space-between" alignItems="center">
              <Typography variant="h6">{title}</Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <IconButton size="small" color="primary">
                    <HtmlTooltip
                      title={
                        <Typography variant="caption" color="textSecondary">
                          Total Appointments: {fNumber(totalAppointments)}
                        </Typography>
                      }
                    >
                      <Info fontSize="small" />
                    </HtmlTooltip>
                  </IconButton>
                  <Box
                    sx={{
                      borderRadius: 2,
                      p: (t) => t.spacing(1, 2),
                      border: (t) => `1px solid ${t.palette.grey[100]}`,
                      fontSize: '12px',
                    }}
                  >
                    {fNumber(totalAppointments)}
                  </Box>
                </Box>
                <FormControl variant="outlined" size="small">
                  <Select
                    value={selectedFilter}
                    onChange={(e) => setSelectedFilter(e.target.value)}
                    sx={{ minWidth: 120 }}
                  >
                    {Object.entries(filterOptions).map(([value, option]) => (
                      <MenuItem key={value} value={value}>
                        {option?.title?.split('By ')[1]}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Box>
            </Box>
          }
        />
        <ChartWrapperStyle dir="ltr">
          <ReactApexChart type="bar" series={[{ data: chartData?.data }]} options={chartOptions} height={380} />
        </ChartWrapperStyle>
      </Card>
    </Grid>
  );
}
