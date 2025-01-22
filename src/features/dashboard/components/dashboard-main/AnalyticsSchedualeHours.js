import { Box, Card, CardHeader } from '@mui/material';
import React, { useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import styled from '@emotion/styled';

const AnalyticsSchedualeHours = () => {
  const [state, setState] = useState({
    series: [14, 23, 21, 17, 15, 10, 12, 17, 21],
    options: {
      chart: {
        type: 'polarArea',
      },
      stroke: {
        colors: ['#fff'],
      },
      fill: {
        opacity: 0.8,
      },
      responsive: [
        {
          breakpoint: 5000,
          options: {
            chart: {
              width: 500,
            },
            legend: {
              position: 'right',
            },
          },
        },
        {
          breakpoint: 2100,
          options: {
            chart: {
              width:400,
            },
            legend: {
              position: 'right',
            },
          },
        },
        {
          breakpoint: 1700,
          options: {
            chart: {
              width:300,
            },
            legend: {
              position: 'right',
            },
          },
        },
        {
          breakpoint: 1000,
          options: {
            chart: {
              width:300,
            },
            legend: {
              position: 'bottom',
            },
          },
        },
        {
          breakpoint: 480,
          options: {
            chart: {
              width: 200,
            },
            legend: {
              position: 'bottom',
            },
          },
        },
      ],
    },
  });

  return (
    <Card
      sx={{
        boxShadow: '0 0 2px 0 rgba(145, 158, 171, 0.24), 0 16px 32px -4px rgba(145, 158, 171, 0.24)',
        borderRadius: '16px',
      }}
    >
      <CardHeader title="Scheduled vs Booked Hours" />
      <Box
        mt={3}
        mb={3}
        display="flex"
        justifyContent="center" // Center horizontally
        alignItems="center" // Center vertically
        height="100%" // Ensure the Box takes full height
      >
        <ReactApexChart
          series={state.series}
          options={state.options}
          type="polarArea"
          height={600} // Increased height for the chart
        />
      </Box>
    </Card>
  );
};

export default AnalyticsSchedualeHours;
