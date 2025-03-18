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
                    labels: {
                        show: true,
                        total: {
                            show: true,
                            label: 'Total',
                            color: '#637381',
                            fontSize: '20px',
                            fontWeight: "bolder",
                            formatter: (w) => w.globals.seriesTotals.reduce((a, b) => a + b, 0)
                        }
                    }
                }
            }
        },
        legend: {
            position: 'bottom',
            horizontalAlign: 'center', // Center align for bottom position
        },
        responsive: [
            {
                breakpoint: 480,
                options: {
                    chart: {
                        width: 200
                    },
                    legend: {
                        position: 'bottom',
                        itemMargin: {
                            horizontal: 4
                        }
                    }
                }
            },
            {
                breakpoint: 1500,
                options: {
                    chart: {
                        width: 250,
                        height: 250,
                    },
                    legend: {
                        position: 'bottom',
                        itemMargin: {
                            horizontal: 4
                        }
                    }
                }
            },
            {
                breakpoint: 2200,
                options: {
                    chart: {
                        width: 250,
                        height: 250
                    },
                    legend: {
                        position: 'bottom',
                        itemMargin: {
                            horizontal: 4
                        }
                    }
                }
            },
            {
                breakpoint: 2500,
                options: {
                    chart: {
                        width: 500,
                        height: 250,
                    },
                    legend: {
                        position: "bottom",
                        itemMargin: {
                            horizontal: 10,
                        }
                    }
                }
            },
            // Adjusted breakpoint for 10000 to show legend on the right
            {
                breakpoint: 10000,
                options: {
                    chart: {
                        width: 500,
                        height: 250,
                    },
                    legend: {
                        position: "right",
                        horizontalAlign: "center",
                        itemMargin: {
                            horizontal: 10,
                        }
                    }
                }
            }
        ]
    };

    return (
        <Box sx={apptOverviewWrapper}>
            <Typography variant="h5" sx={{ color: t => t.palette.grey[700], fontWeight: 500, fontSize: { xl: "16px", lg: "14px", md: "18px", sm: "28px", xs: "32px" } }}>
                Appointments Overview
            </Typography>
            <Box sx={{ display: "flex", justifyContent: "center" }}>
                <ReactApexChart
                    type="donut"
                    series={chartData}
                    options={chartOptions}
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
    height: "350px",
    gap: 2,
};