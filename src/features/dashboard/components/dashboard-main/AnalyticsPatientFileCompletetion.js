import { Card, CardHeader } from '@material-ui/core';
import { Box } from '@mui/material';
import { useState } from 'react';
import ReactApexChart from 'react-apexcharts';

const AnalyticsPatientFileCompletetion = () => {
  const [state, setState] = useState({
    series: [44, 55], // Example data for the chart
    options: {
      chart: {
        type: 'donut',
        height: 375, // Set the height of the chart
      },
      labels: ['Complete', 'Not Complete'], // Custom labels for the chart
      legend: {
        position: 'right', // Position the legend on the right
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
              width: 400,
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
              width: 300,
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
              width: 300,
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
      <CardHeader title="Patient File Completion" />
      <Box
        mt={3}
        display="flex"
        justifyContent="center" // Center horizontally
        alignItems="center" // Center vertically
        height="100%" // Ensure the Box takes full height
      >
        <ReactApexChart
          type="donut"
          series={state.series}
          options={state.options}
          height={375} // Set the height of the chart
        />
      </Box>
    </Card>
  );
};

export default AnalyticsPatientFileCompletetion;
