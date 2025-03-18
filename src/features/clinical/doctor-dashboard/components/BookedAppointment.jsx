import { Box, ToggleButton, ToggleButtonGroup, Typography, useTheme } from '@mui/material';
import { useState, useEffect } from 'react';
import ReactApexChart from 'react-apexcharts';

const BookedAppointment = () => {
    const [view, setView] = useState('day');
    const [chartData, setChartData] = useState({ series: [], categories: [] });
    const theme = useTheme();
    useEffect(() => {
        switch (view) {
            case 'day':
                setChartData({
                    categories: ['8 AM', '10 AM', '12 PM', '2 PM', '4 PM', '6 PM', '8 PM'],
                    series: [
                        {
                            name: 'Booked',
                            data: [12, 15, 25, 32, 40, 35, 28],
                            color: theme.palette.secondary.main
                        },
                        {
                            name: 'Completed',
                            data: [5, 8, 12, 18, 22, 20, 15],
                            color: theme.palette.primary.main
                        }
                    ]
                });
                break;
            case 'weekly':
                setChartData({
                    categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                    series: [
                        {
                            name: 'Booked',
                            data: [45, 52, 60, 70, 65, 55, 48],
                            color: theme.palette.secondary.main
                        },
                        {
                            name: 'Completed',
                            data: [20, 25, 30, 35, 32, 28, 22],
                            color: theme.palette.primary.main
                        }
                    ]
                });
                break;
            case 'monthly':
                setChartData({
                    categories: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
                    series: [
                        {
                            name: 'Booked',
                            data: [150, 180, 200, 170],
                            color: theme.palette.secondary.main
                        },
                        {
                            name: 'Completed',
                            data: [70, 85, 95, 80],
                            color: theme.palette.primary.main
                        }
                    ]
                });
                break;
        }
    }, [view]);

    const chartOptions = {
        chart: {
            type: 'area',
            height: '100%',
            toolbar: { show: false },
            zoom: { enabled: false }
        },
        dataLabels: { enabled: false },
        stroke: {
            curve: 'smooth',
            width: 0
        },
        fill: {
            type: 'gradient',
            gradient: {
                shadeIntensity: 1,
                opacityFrom: 0.7,
                opacityTo: 0.3,
                stops: [0, 90, 100]
            }
        },
        xaxis: {
            categories: chartData.categories,
            labels: {
                style: {
                    colors: theme.palette.text.secondary,
                    fontSize: '12px'
                }
            }
        },
        yaxis: {
            labels: {
                style: {
                    colors: theme.palette.text.secondary,
                    fontSize: '12px'
                },
                formatter: (value) => `${value}`
            }
        },
        tooltip: {
            x: { show: false },
            y: {
                formatter: (value) => `${value}`,
                title: {
                    formatter: (seriesName) => `${seriesName}:`
                }
            }
        },
        responsive: [{
            breakpoint: 600,
            options: {
                chart: { height: 300 },
                legend: {
                    show: false
                }
            }
        }]
    };

    return (
        <Box sx={bookedApptStyle}>
            {/* Header Section */}
            <Box sx={{
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                justifyContent: 'space-between',
                alignItems: { xs: 'flex-start', sm: 'center' },
                gap: 2,
                mb: 3
            }}>
                <Typography variant="h5" sx={{
                    fontWeight: 700,
                    color: (t) => t.palette.grey[700],
                    fontSize: { xs: '0.8rem', sm: '1rem' }
                }}>
                    Booked Appointments
                </Typography>

                {/* Filters and Status */}
                <Box sx={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    gap: 1,
                    width: { xs: '100%', sm: 'auto' }
                }}>
                    {/* Status Badges */}
                    <Box sx={{ display: 'flex', gap: 1, flexShrink: 0 }}>
                        <Box sx={{
                            borderRadius: 10,
                            p: (t) => t.spacing(0.25, 1),
                            color: (t) => t.palette.secondary.main,
                            border: (t) => `1px solid ${t.palette.secondary.main}`,
                            fontWeight: 500,
                            fontSize: { xs: '0.75rem', sm: '0.875rem' }
                        }}>
                            Booked
                        </Box>
                        <Box sx={{
                            borderRadius: 10,
                            p: (t) => t.spacing(0.25, 1),
                            color: (t) => t.palette.primary.main,
                            border: (t) => `1px solid ${t.palette.primary.main}`,
                            fontWeight: 500,
                            fontSize: { xs: '0.75rem', sm: '0.875rem' }
                        }}>
                            Completed
                        </Box>
                    </Box>

                    {/* View Toggle */}
                    <ToggleButtonGroup
                        exclusive
                        value={view}
                        onChange={(e, newView) => setView(newView)}
                        sx={{
                            '& .MuiToggleButton-root': {
                                border: 'none',
                                color: (t) => t.palette.grey[500],
                                fontSize: { xs: '0.75rem', sm: '0.875rem' },
                                '&.Mui-selected': {
                                    color: (t) => t.palette.secondary.main,
                                    backgroundColor: 'transparent',
                                    fontWeight: 'bolder',
                                },
                            },
                        }}
                    >
                        {['Day', 'Weekly', 'Monthly'].map((item) => (
                            <ToggleButton
                                key={item}
                                value={item.toLowerCase()}
                                sx={{
                                    textTransform: 'capitalize',
                                    fontWeight: 500,
                                    px: { xs: 1, sm: 2 },
                                    py: 0.5,
                                }}
                            >
                                {item}
                            </ToggleButton>
                        ))}
                    </ToggleButtonGroup>
                </Box>
            </Box>

            {/* Chart Area */}
            <Box sx={{
                height: { xs: 250, sm: 300 },
                width: '100%',
                position: 'relative'
            }}>
                <ReactApexChart
                    options={chartOptions}
                    series={chartData.series}
                    type="area"
                    height="100%"
                />
            </Box>
        </Box>
    );
};

export default BookedAppointment;

const bookedApptStyle = {
    p: { xs: 2, sm: 3 },
    bgcolor: 'background.paper',
    borderRadius: 2,
    boxShadow: 1,
    width: '100%',
    minHeight: 400,
    height: 'auto',
    display: 'flex',
    flexDirection: 'column'
};