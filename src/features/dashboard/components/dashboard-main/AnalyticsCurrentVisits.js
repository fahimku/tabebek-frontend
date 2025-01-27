import { merge } from 'lodash';
import React, { useState } from 'react'; // Import useState
import ReactApexChart from 'react-apexcharts';
import { Card, CardHeader, Grid, useTheme, MenuItem, Select, FormControl, Box } from '@mui/material'; // Import necessary components
import { fNumber } from 'src/utils/formatNumber';
import { BaseOptionChart } from '../../charts';
import styled from '@emotion/styled';

// ----------------------------------------------------------------------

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

// ----------------------------------------------------------------------

const COUNTRY_DATA = [430, 545];
const GENDER_DATA = [300, 200];

export default function AnalyticsCurrentVisits() {
  const theme = useTheme();
  const [selectedFilter, setSelectedFilter] = useState('nationality'); // State for selected filter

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
      position: 'bottom', // Ensure legend is at the bottom
      horizontalAlign: 'center', // Center the legend horizontally
      itemMargin: { horizontal: 10, vertical: 5 }, // Adjust spacing between legend items
      onItemClick: { toggleDataSeries: true }, // Allow toggling series on legend click
      onItemHover: { highlightDataSeries: true }, // Highlight series on legend hover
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
          chart: { width: '100%' },
          legend: { fontSize: '12px' },
        },
      },
    ],
  };

  const countryChartOptions = merge(BaseOptionChart(), sharedOptions, {
    colors: ['rgb(0, 171, 85)', 'rgb(45, 153, 255)'],
    labels: ['Saudi', 'Non-Saudi'],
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
              formatter: () => {
                const total = COUNTRY_DATA.reduce((a, b) => a + b, 0);
                return total;
              },
            },
          },
        },
      },
    },
  });

  const genderChartOptions = merge(BaseOptionChart(), sharedOptions, {
    colors: ['rgb(255, 99, 132)', 'rgb(54, 162, 235)'],
    labels: ['Male', 'Female'],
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
              formatter: () => {
                const total = GENDER_DATA.reduce((a, b) => a + b, 0);
                return fNumber(total);
              },
            },
          },
        },
      },
    },
  });

  // Handle filter change
  const handleFilterChange = (event) => {
    setSelectedFilter(event.target.value);
  };

  return (
    <>
      <Grid item xs={12}>
        <Card variant="outlined" sx={{ height: '100%', borderRadius: '12px' }}>
          <CardHeader
            title={
              <Box display="flex" justifyContent="space-between" alignItems="center">
                <Box>Patient By {selectedFilter === 'nationality' ? "Nationality" : "Gender"}</Box> {/* Title on the left */}
                <FormControl variant="outlined" size="small">
                  <Select
                    value={selectedFilter}
                    onChange={handleFilterChange}
                    sx={{ minWidth: 120 }} // Adjust width as needed
                  >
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
    </>
  );
}
