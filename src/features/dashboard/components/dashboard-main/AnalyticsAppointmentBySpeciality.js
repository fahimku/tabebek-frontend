import { merge } from 'lodash';
import React, { useState } from 'react';
import ReactApexChart from 'react-apexcharts';
// material
import { Box, Card, CardHeader, MenuItem, Select, FormControl, Grid, Typography } from '@material-ui/core';
// utils
import { fNumber } from 'src/utils/formatNumber';
//
import { BaseOptionChart } from '../../charts';
import styled from '@emotion/styled';
import { HtmlTooltip } from 'src/services/shared/sharedStyle';
import { Info } from '@mui/icons-material';
import { IconButton } from '@mui/material';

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

export default function AnalyticsAppointmentBySpeciality() {
  const [selectedFilter, setSelectedFilter] = useState('serviceType'); // State for selected filter

  // Data for the chart based on the selected filter
  const getChartData = () => {
    if (selectedFilter === 'serviceType') {
      return {
        series: [{ data: [400, 1200] }], // Example data for service type
        categories: ['Physiotherapy', 'MRI Body'],
        title: 'Appointments By Service Type', // Dynamic title
      };
    } else if (selectedFilter === 'doctors') {
      return {
        series: [{ data: [400, 430, 448, 470, 540, 580, 690, 1100, 1200] }], // Example data for doctors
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
        title: 'Appointments By Doctors', // Dynamic title
      };
    } else if (selectedFilter === 'speciality') {
      return {
        series: [{ data: [300, 500, 700] }], // Example data for speciality
        categories: ['Consultation', 'Treatment', 'Oxygen Therapy'],
        title: 'Appointments By Speciality', // Dynamic title
      };
    }
    return {
      series: [],
      categories: [],
      title: 'Appointments', // Default title
    };
  };

  const { series, categories, title } = getChartData();

  // Calculate the total number of appointments
  const totalAppointments = series[0]?.data.reduce((sum, value) => sum + value, 0) || 0;

  // Dynamically update chart options
  const chartOptions = merge(BaseOptionChart(), {
    chart: {
      type: 'bar', // Use bar chart type
      animations: {
        enabled: true,
        easing: 'easeinout',
        speed: 800,
      },
    },
    stroke: { colors: ['transparent'] }, // Remove stroke for a cleaner look
    legend: {
      position: 'bottom', // Ensure legend is at the bottom
      horizontalAlign: 'center', // Center the legend horizontally
      fontSize: '14px',
      labels: { colors: 'text.primary' },
      itemMargin: { horizontal: 10, vertical: 5 }, // Adjust spacing between legend items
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
        minHeight: "20px",
        maxHeight:"30px",
        borderRadius: 2, 
      },
    },
    xaxis: {
      categories: categories, // Dynamic categories based on filter
      labels: {
        style: {
          fontSize: '14px', // Increase font size
          fontWeight: 'bold', // Make font bold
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
                <Box>
                  <Typography variant="h6">{title}</Typography> {/* Dynamic title based on filter */}
                </Box>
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
                      onChange={handleFilterChange}
                      sx={{ minWidth: 120 }} // Adjust width as needed
                    >
                      <MenuItem value="serviceType">Service Type</MenuItem>
                      <MenuItem value="doctors">Doctors</MenuItem>
                      <MenuItem value="speciality">Speciality</MenuItem>
                    </Select>
                  </FormControl>
                </Box>
              </Box>
            }
          />
          <ChartWrapperStyle dir="ltr">
            {selectedFilter === 'serviceType' && (
              <ReactApexChart type="bar" series={series} options={chartOptions} height={380} />
            )}
            {selectedFilter === 'doctors' && (
              <ReactApexChart type="bar" series={series} options={chartOptions} height={380} />
            )}
            {selectedFilter === 'speciality' && (
              <ReactApexChart type="bar" series={series} options={chartOptions} height={380} />
            )}
          </ChartWrapperStyle>
        </Card>
      </Grid>
    </>
  );
}
