import { Box, ToggleButton, ToggleButtonGroup, Typography } from '@mui/material';
import { useState } from 'react';
import ReactApexChart from 'react-apexcharts';

const ScheduleChart = () => {
    const [view, setView] = useState('day');
    const chartOptions = {
        chart: {
            type: 'bar',
            toolbar: { show: false }
        },
        plotOptions: {
            bar: {
                horizontal: false,
                columnWidth: '80%',
                endingShape: 'rounded',
                borderRadius: 3,
            }
        },
        colors: ['#2196F3', '#4CAF50'], // Blue for Scheduled, Green for White Hours

        xaxis: {
            categories: ['10:00 AM', '12:00 PM', '2:00 PM', '4:00 PM', '6:00 PM'],

        },
        legend: {
            show: false
        }
    };

    const chartSeries = [
        {
            name: 'Scheduled',
            data: [2, 1.5, 3, 2.5, 1.8]
        },
        {
            name: 'White Hours',
            data: [, 0.5, 1.2, 0.8, 0.6]
        }
    ];

    return (
        <Box sx={chartContainer}>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 500, color: t => t.palette.grey[700] }}>
                    Schedule Information
                </Typography>

                <ToggleButtonGroup
                    exclusive
                    value={view}
                    onChange={(e, newView) => setView(newView)}
                    sx={{
                        '& .MuiToggleButton-root': {
                            border: 'none',
                            color: t => t.palette.grey[500],
                            '&.Mui-selected': {
                                color: t => t.palette.secondary.main,
                                backgroundColor: 'transparent',
                                fontWeight: "bolder"
                            }
                        }
                    }}
                >
                    {['Day', 'Weekly', 'Monthly'].map((item) => (
                        <ToggleButton
                            key={item}
                            value={item.toLowerCase()}
                            sx={{
                                textTransform: 'capitalize',
                                fontWeight: 500,
                                px: 2,
                                py: 0.5
                            }}
                        >
                            {item}
                        </ToggleButton>
                    ))}
                </ToggleButtonGroup>
            </Box>
            <ReactApexChart
                options={chartOptions}
                series={chartSeries}
                type="bar"
                height="300px"
                maxHeight="300px"
            />
        </Box>
    );
};

// Style constants
const chartContainer = {
    p: 3,
    bgcolor: 'background.paper',
    borderRadius: 2,
    boxShadow: 1,
    width: '100%',
    height: "350px",
};

export default ScheduleChart;