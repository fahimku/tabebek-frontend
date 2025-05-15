import { Box, Card, CardHeader, useTheme } from '@mui/material';
import React, { useState, useEffect, useRef } from 'react';
import ReactApexChart from 'react-apexcharts';
import styled from '@emotion/styled';

const RootStyle = styled(Card)(({ theme }) => ({
  boxShadow: '0 0 2px 0 rgba(145, 158, 171, 0.24), 0 16px 32px -4px rgba(145, 158, 171, 0.24)',
  textAlign: 'center',
  borderRadius: '16px',
  padding: theme.spacing(5, 0),
  color: theme.palette.success.darker, // Updated text color
  // border: '2px solid #E8F5E9',
  //   backgroundColor: '#E8F5E9', // Updated background color (light green)
  height: '100%',
}));

const StyledChartWrapper = styled(Box)(({ theme }) => ({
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
    overflow: 'hidden !important',
  },
}));

const AnalyticsSchedualeHours = () => {
  const theme = useTheme();
  const chartRef = useRef(null);
  const [containerWidth, setContainerWidth] = useState(0);

  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      const width = entries[0].contentRect.width;
      setContainerWidth(width);
    });

    if (chartRef.current) {
      observer.observe(chartRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Calculate dynamic height based on container width
  const dynamicHeight = containerWidth > 0 ? Math.min(400, containerWidth * 0.75) : 300;

  const chartOptions = {
    chart: {
      type: 'radialBar',
    },
    plotOptions: {
      radialBar: {
        hollow: {
          size: '50%', // Adjust the size of the hollow area
        },
        dataLabels: {
          name: {
            fontSize: '14px',
            color: theme.palette.text.primary,
          },
          value: {
            fontSize: '20px',
            color: theme.palette.text.primary,
            formatter: (val) => `${val}%`, // Display values as percentages
          },
          total: {
            show: true,
            label: 'Total',
            color: theme.palette.text.primary,
            formatter: () => '100%', // Display a total value (optional)
          },
        },
      },
    },
    stroke: {
      lineCap: 'round', // Rounded edges for the bars
    },
    labels: ['6am-8am', '8am-10am', '10am-12pm', '12pm-2pm', '2pm-4pm', '4pm-6pm'], // Labels for each radial bar
    legend: {
      position: 'bottom', // Always position the legend at the bottom
      horizontalAlign: 'center', // Center the legend horizontally
      fontSize: '14px',
      labels: {
        colors: theme.palette.text.primary,
        useSeriesColors: false, // Use custom colors for legend labels
      },
      markers: {
        width: 12,
        height: 12,
        strokeWidth: 0,
        strokeColor: theme.palette.background.paper,
        radius: 12,
      },
      itemMargin: {
        horizontal: 10, // Adjust spacing between legend items
        vertical: 5,
      },
    },
    responsive: [
      {
        breakpoint: theme.breakpoints.values.xl,
        options: {
          chart: {
            width: containerWidth * 0.7,
          },
        },
      },
      {
        breakpoint: theme.breakpoints.values.lg,
        options: {
          chart: {
            width: containerWidth * 0.6,
          },
        },
      },
      {
        breakpoint: theme.breakpoints.values.md,
        options: {
          chart: {
            width: containerWidth * 0.8,
          },
        },
      },
      {
        breakpoint: theme.breakpoints.values.sm,
        options: {
          chart: {
            width: containerWidth * 0.9,
          },
          legend: {
            fontSize: '12px',
          },
        },
      },
    ],
  };

  return (
    <RootStyle sx={{}}>
      <CardHeader title="Scheduled vs Booked Hours" />
      <StyledChartWrapper ref={chartRef} mt={3} mb={3}>
        <ReactApexChart
          series={[70, 80, 90, 60, 50, 40]} // Example data (percentages)
          options={chartOptions}
          type="radialBar" // Set chart type to radialBar
          height={dynamicHeight}
        />
      </StyledChartWrapper>
    </RootStyle>
  );
};

export default AnalyticsSchedualeHours;
