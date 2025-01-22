import { merge } from 'lodash';
import ReactApexChart from 'react-apexcharts';
// material
import { Card, CardHeader, Grid, Box, Divider } from '@mui/material';
// utils
import { fNumber } from 'src/utils/formatNumber';
//
import { BaseOptionChart } from '../../charts';
import styled from '@emotion/styled';
import { useTheme } from '@emotion/react';

// ----------------------------------------------------------------------

const CHART_HEIGHT = 372;
const LEGEND_HEIGHT = 72;

const ChartWrapperStyle = styled('div')(({ theme }) => ({
  height: CHART_HEIGHT,
  marginTop: theme.spacing(5),
  '& .apexcharts-canvas svg': { height: CHART_HEIGHT },
  '& .apexcharts-canvas svg,.apexcharts-canvas foreignObject': {
    overflow: 'visible',
  },
  '& .apexcharts-legend': {
    height: LEGEND_HEIGHT,
    alignContent: 'center',
    position: 'relative !important',
    borderTop: `solid 1px ${theme.palette.divider}`,
    top: `calc(${CHART_HEIGHT - LEGEND_HEIGHT}px) !important`,
  },
}));

// ----------------------------------------------------------------------

const COUNTRY_DATA = [43440, 5435]; // Data for "Patient By Country"
const GENDER_DATA = [30000, 20000]; // Data for "Patient By Gender"

export default function AnalyticsCurrentVisits() {
  const theme = useTheme();

  // Options for "Patient By Country" chart
  const countryChartOptions = merge(BaseOptionChart(), {
    colors: ['rgb(0, 171, 85)', 'rgb(45, 153, 255)'], // Green and Blue
    labels: ['Saudi', 'Non-Saudi'],
    stroke: { colors: [theme.palette.background.paper] },
    legend: { floating: true, horizontalAlign: 'center' },
    dataLabels: { enabled: true, dropShadow: { enabled: false } },
    tooltip: {
      fillSeriesColor: false,
      y: {
        formatter: (seriesName) => fNumber(seriesName),
        title: {
          formatter: () => '',
        },
      },
    },
    plotOptions: {
      pie: { donut: { labels: { show: false } } },
    },
    
  });

  // Options for "Patient By Gender" chart
  const genderChartOptions = merge(BaseOptionChart(), {
    colors: ['rgb(255, 99, 132)', 'rgb(54, 162, 235)'], // Pink and Blue
    labels: ['Male', 'Female'],
    stroke: { colors: [theme.palette.background.paper] },
    legend: { floating: true, horizontalAlign: 'center' },
    dataLabels: { enabled: true, dropShadow: { enabled: false } },
    tooltip: {
      fillSeriesColor: false,
      y: {
        formatter: (seriesName) => fNumber(seriesName),
        title: {
          formatter: () => '',
        },
      },
    },
    plotOptions: {
      pie: { donut: { labels: { show: false } } },
    },
  });

  return (
    <Grid container  spacing={3}>
      {/* Left Card: Patient By Country */}
      <Grid item xs={12} md={6}>
        <Card
          sx={{
            boxShadow: '0 0 2px 0 rgba(145, 158, 171, 0.24), 0 16px 32px -4px rgba(145, 158, 171, 0.24)',
            borderRadius: '16px',
          }}
        >
          <CardHeader title="Patient By Nationality" />
          <ChartWrapperStyle dir="ltr">
            <ReactApexChart type="pie" series={COUNTRY_DATA} options={countryChartOptions} height={280} />
          </ChartWrapperStyle>
        </Card>
      </Grid>


      <Grid item xs={12} md={6}>
        <Card
          sx={{
            boxShadow: '0 0 2px 0 rgba(145, 158, 171, 0.24), 0 16px 32px -4px rgba(145, 158, 171, 0.24)',
            borderRadius: '16px',
          }}
        >
          <CardHeader title="Patient By Gender" />
          <ChartWrapperStyle dir="ltr">
            <ReactApexChart type="pie" series={GENDER_DATA} options={genderChartOptions} height={280} />
          </ChartWrapperStyle>
        </Card>
      </Grid>
    </Grid>
  );
}
