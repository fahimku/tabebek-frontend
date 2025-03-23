import { Box, Typography } from '@mui/material';
import React from 'react';
import ReactApexChart from 'react-apexcharts';
import { useSelector } from 'react-redux';
import { BaseOptionChart } from 'src/features/dashboard/charts';

const AppointmentsOverview = () => {
    const { doctorDashboardViewList } = useSelector(state => state.DoctorDashboardSlice);

    const data = doctorDashboardViewList?.appointment_status_count;
    let chartData = [];
    let chartLabels = [];
    let chartColors = [];
    console.log({ data })
    if (data && data?.length > 0) {
        chartData = data?.map(item => item?.count || 0);
        chartLabels = data?.map(item => item?.name || '');
        chartColors = data?.map(item => item?.colour || '#ccc');
    }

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
            show: true,
            showForZeroSeries: true,
            position: 'bottom',
            horizontalAlign: 'center',
            fontSize: '12px',
            markers: {
                width: 12,
                height: 12,
            },
            itemMargin: {
                horizontal: 8,
                vertical: 4,
            },
        },
        responsive: [
            {
                breakpoint: 1450,
                options: {
                    chart: {
                        width: '100%',
                        height: 300
                    },
                    legend: {
                        position: 'bottom',
                        horizontalAlign: 'start',
                        fontSize: '12px',

                    }
                }
            },
            {
                breakpoint: 2304,
                options: {
                    chart: {
                        width: '100%',
                        height: 300
                    },
                    legend: {
                        position: 'bottom',
                        horizontalAlign: 'top',
                        fontSize: '12px',

                    }
                }
            },
            {
                breakpoint: 10000,
                options: {
                    chart: {
                        width: '100%',
                        height: 300
                    },
                    legend: {
                        position: 'right',
                        horizontalAlign: 'top',
                        fontSize: '12px',

                    }
                }
            },
            {
                breakpoint: 700,
                options: {
                    chart: {
                        width: '100%',
                        height: 300
                    },
                    legend: {
                        position: 'bottom',
                        horizontalAlign: 'start',
                        fontSize: '12px',

                    }
                }
            },
        ]
    };

    return (
        <Box sx={apptOverviewWrapper}>
            <Typography variant="h5" sx={headerStyles}>
                Appointments Overview
            </Typography>
            {data && data?.length > 0 && (
                <Box sx={chartContainerStyles}>
                    <ReactApexChart
                        type="donut"
                        series={chartData}
                        options={chartOptions}
                        width="100%"
                        height={450}
                    />
                </Box>
            )}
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
    width: '100%',
    gap: 2,
    height: 'auto',
    minHeight: '400px'
};

const headerStyles = {
    color: theme => theme.palette.grey[700],
    fontWeight: 500,
    fontSize: { xs: "0.75rem", sm: "1rem" }
};

const chartContainerStyles = {
    position: 'relative',
    width: '100%',
    '& .apexcharts-legend': {
        maxHeight: '150px',
        overflowY: 'auto',
        paddingRight: '8px',
        '&.apexcharts-legend-bottom': {
            maxWidth: '100%',
            overflowX: 'auto',
            display: 'flex',
            flexWrap: 'nowrap',
            justifyContent: 'center',
            '& > div': {
                display: 'flex',
                flexWrap: 'nowrap'
            }
        },
        '&::-webkit-scrollbar': {
            width: '6px',
            height: '6px'
        },
        '&::-webkit-scrollbar-thumb': {
            backgroundColor: '#888',
            borderRadius: '3px',
        }
    }
};