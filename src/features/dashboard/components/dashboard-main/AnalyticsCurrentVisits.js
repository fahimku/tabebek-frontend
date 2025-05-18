import { merge } from 'lodash';
import React, { useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import { Card, CardHeader, Grid, useTheme, MenuItem, Select, FormControl, Box } from '@mui/material';
import { fNumber } from 'src/utils/formatNumber';
import { BaseOptionChart } from '../../charts';
import styled from '@emotion/styled';
import { formattedKeys } from 'src/utils/formateStrings';

const ChartWrapperStyle = styled('div')(({ theme }) => ({
  position: 'relative',
  height: '100%',
  padding: theme.spacing(1, 2),
  '& .apexcharts-canvas svg': {
    height: 'auto !important',
    overflow: 'visible',
  },
  '& .apexcharts-legend': {
    padding: theme.spacing(4, 0),
    borderTop: `solid 1px ${theme.palette.divider}`,
    position: 'relative !important',
    justifyContent: 'center !important',
    [theme.breakpoints.up('md')]: {
      position: 'absolute !important',
      right: 0,
      top: '0 !important',
      transform: 'translateY(0)',
      flexDirection: 'column',
      borderTop: 'none',
      padding: theme.spacing(0, 2),
    },
    [theme.breakpoints.down('md')]: {
      position: 'relative !important',
      bottom: '16px !important',
      justifyContent: 'center !important',
      flexDirection: 'row',
      borderTop: `solid 1px ${theme.palette.divider}`,
      overflow: 'hidden !important',
      height: 48,
    },
  },
}));

// const COUNTRY_DATA = [430, 545];
// const GENDER_DATA = [300, 200];

export default function AnalyticsCurrentVisits({ dataList }) {
  const theme = useTheme();
  const [selectedFilter, setSelectedFilter] = useState('nationality');

  const sharedOptions = {
    chart: {
      parentHeightOffset: 0,
      animations: {
        enabled: true,
        easing: 'easeinout',
        speed: 800,
      },
    },
    stroke: { colors: [theme.palette.background.paper] },
    legend: {
      fontSize: '14px',
      labels: { colors: theme.palette.text.primary },
      position: 'right',
      horizontalAlign: 'center',
      itemMargin: { horizontal: 10, vertical: 5 },
      onItemClick: { toggleDataSeries: true },
      onItemHover: { highlightDataSeries: true },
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
    responsive: [
      {
        breakpoint: theme.breakpoints.values.md,
        options: {
          legend: {
            position: 'bottom',
            horizontalAlign: 'center',
            itemMargin: { horizontal: 5, vertical: 2 },
            fontSize: '12px',
          },
          plotOptions: {
            pie: {
              donut: {
                labels: {
                  total: {
                    fontSize: '16px',
                  },
                  value: {
                    fontSize: '14px',
                  },
                },
              },
            },
          },
        },
      },
      {
        breakpoint: theme.breakpoints.values.sm,
        options: {
          chart: {
            height: 300,
          },
          legend: {
            fontSize: '10px',
            itemMargin: { horizontal: 3, vertical: 1 },
          },
        },
      },
    ],
  };

  const chartOptionsConfig = (colors, labels, data) =>
    merge(BaseOptionChart(), sharedOptions, {
      colors,
      labels,
      plotOptions: {
        pie: {
          donut: {
            labels: {
              show: true,
              total: {
                show: true,
                label: 'Total',
                color: theme.palette.text.primary,
                fontSize: '18px',
                formatter: () => (data?.length > 0 ? data?.reduce((a, b) => a + b, 0) : 0),
              },
            },
          },
        },
      },
    });

  var COUNTRY_DATA = dataList?.patient_by_nationality ? Object.values(dataList?.patient_by_nationality || null) : [];

  var GENDER_DATA = dataList?.patient_by_gender ? Object.values(dataList?.patient_by_gender || null) : [];

  const countryChartOptions = chartOptionsConfig(
    ['rgb(0, 171, 85)', 'rgb(45, 153, 255)'],
    formattedKeys(dataList?.patient_by_nationality),
    COUNTRY_DATA ? COUNTRY_DATA : []
  );

  const genderChartOptions = chartOptionsConfig(
    ['rgb(54, 162, 235)', 'rgb(255, 99, 132)'],
    formattedKeys(dataList?.patient_by_gender),
    GENDER_DATA ? GENDER_DATA : []
  );

  const handleFilterChange = (event) => {
    setSelectedFilter(event.target.value);
  };

  return (
    <Grid item xs={12}>
      <Card variant="outlined" sx={{ height: '100%', borderRadius: '12px' }}>
        <CardHeader
          title={
            <Box display="flex" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={2}>
              <Box>Patients By {selectedFilter === 'nationality' ? 'Nationality' : 'Gender'}</Box>
              <FormControl variant="outlined" size="small">
                <Select value={selectedFilter} onChange={handleFilterChange} sx={{ minWidth: 120 }}>
                  <MenuItem value="nationality">Nationality</MenuItem>
                  <MenuItem value="gender">Gender</MenuItem>
                </Select>
              </FormControl>
            </Box>
          }
        />
        <ChartWrapperStyle dir="ltr">
          {selectedFilter === 'nationality' && (
            <ReactApexChart type="donut" series={COUNTRY_DATA} options={countryChartOptions} height={380} />
          )}
          {selectedFilter === 'gender' && (
            <ReactApexChart type="donut" series={GENDER_DATA} options={genderChartOptions} height={380} />
          )}
        </ChartWrapperStyle>
      </Card>
    </Grid>
  );
}
