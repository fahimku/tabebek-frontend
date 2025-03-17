import { Box, Typography } from '@mui/material';
import React from 'react';
import ReactApexChart from 'react-apexcharts';
import { BaseOptionChart } from 'src/features/dashboard/charts';

const AppointmentsOverview = () => {
    const chartData = [20, 14, 15, 8]; // Example data - replace with your actual numbers
    const chartLabels = ['Scheduled', 'Completed', 'Arrived', 'Cancelled'];
    const chartColors = ['#2196f3', '#4caf50', '#ff9800', '#f44336'];

    const chartOptions = {
        ...BaseOptionChart(),
        labels: chartLabels,
        colors: chartColors,
        plotOptions: {
            pie: {
                donut: {
                    size: '65%',
                    labels: {
                        show: true,
                        total: {
                            show: true,
                            label: 'Total',
                            color: '#637381',
                            fontSize: '20px',
                            fontWight: "bolder",
                            formatter: (w) => w.globals.seriesTotals.reduce((a, b) => a + b, 0)
                        }
                    }
                }
            }
        },
        legend: {
            position: 'right',
            horizontalAlign: 'right',
            itemMargin: {
                horizontal: 10,
                vertical: 5
            }
        },
        responsive: [{
            breakpoint: 480,
            options: {
                chart: {
                    width: 200
                },
                legend: {
                    position: 'right'
                }
            }
        }]
    };

    return (
        <Box sx={apptOverviewWrapper}>
            <Typography variant="h5" sx={{ color: t => t.palette.grey[700], fontWeight: 500 }}>
                Appointments Overview
            </Typography>
            <Box sx={{ height: 350 }}>
                <ReactApexChart
                    type="donut"
                    series={chartData}
                    options={chartOptions}
                    height="100%"
                />
            </Box>
        </Box>
    );
};

export default AppointmentsOverview;

const apptOverviewWrapper = {
    boxShadow: '0px 1px 2px rgba(25, 39, 52, .05), 0px 0px 4px rgba(25, 39, 52, .1)',
    borderRadius: '10px',
    padding: '24px',
    backgroundColor: '#fff',
    display: "flex",
    flexDirection: "column",
    gap: 2,
    height: "350px"
};