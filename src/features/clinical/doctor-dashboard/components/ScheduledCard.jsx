import { Box, ToggleButton, ToggleButtonGroup, Typography } from '@mui/material';
import { useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import { useSelector } from 'react-redux';

const ScheduleChart = () => {
    const { doctorDashboardViewList } = useSelector(state => state.DoctorDashboardSlice);
    const [view, setView] = useState('day');
    const data = doctorDashboardViewList?.schedule_information || [];
    const roster = doctorDashboardViewList?.user_roster?.roster || [];

    // Format hour to 12-hour with AM/PM
    const formatHour = (hour) => {
        const adjustedHour = hour % 24;
        if (adjustedHour === 0) return '12 AM';
        if (adjustedHour === 12) return '12 PM';
        return adjustedHour < 12 ?
            `${adjustedHour} AM` :
            `${adjustedHour - 12} PM`;
    };

    // Generate time slots based on roster
    const generateTimeSlots = () => {
        if (!roster) return [];

        const start = parseInt(roster?.start_time?.split(':')[0]);
        const end = parseInt(roster?.end_time?.split(':')[0]);
        const slots = [];

        let currentHour = start;
        while (currentHour < end) {
            const nextHour = currentHour + 2;
            const startLabel = formatHour(currentHour);
            const endLabel = formatHour(nextHour);
            slots.push(`${startLabel} - ${endLabel}`);
            currentHour = nextHour;
        }

        return slots;
    };

    const timeSlots = generateTimeSlots();
    const slotCount = timeSlots.length;

    // Track status counts per time slot
    const statusCountsPerSlot = {};
    let maxStatusesPerSlot = 0;

    const statusSeries = data.reduce((acc, appointment) => {
        const status = appointment?.appt_status_information;
        if (!status || !roster) return acc;

        const rosterStart = parseInt(roster?.start_time?.split(':')[0]);
        const appointmentHour = parseInt(appointment?.start_time?.split(':')[0]);
        const timeIndex = Math.floor((appointmentHour - rosterStart) / 2);

        if (timeIndex < 0 || timeIndex >= slotCount) return acc;

        const statusName = status.name || 'Unknown';

        // Track status counts
        if (!statusCountsPerSlot[timeIndex]) {
            statusCountsPerSlot[timeIndex] = new Set();
        }
        statusCountsPerSlot[timeIndex].add(statusName);
        maxStatusesPerSlot = Math.max(maxStatusesPerSlot, statusCountsPerSlot[timeIndex].size);

        // Create series data
        if (!acc[statusName]) {
            acc[statusName] = {
                name: statusName,
                color: status.colour || '#cccccc',
                data: new Array(slotCount).fill(0)
            };
        }

        acc[statusName].data[timeIndex] += 1;
        return acc;
    }, {});

    // Chart configuration (keep previous options)
    const chartOptions = {
        chart: {
            type: 'bar',
            toolbar: { show: false },
            stacked: false,
        },
        plotOptions: {
            bar: {
                horizontal: false,
                columnWidth: "100%",
                borderRadius: 3,
            }
        },
        colors: Object.values(statusSeries).map(status => status.color),
        xaxis: {
            categories: timeSlots,
            labels: {
                style: { fontSize: '12px' }
            }
        },
        tooltip: {
            y: {
                formatter: (val) => `${val} appointment${val !== 1 ? 's' : ''}`
            }
        },
        legend: {
            show: false,
            position: 'bottom',

        }
    };

    const chartSeries = Object.values(statusSeries).map(status => ({
        name: status.name,
        data: status.data
    }));

    return (
        <Box sx={chartContainer}>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 500, color: t => t.palette.grey[700] }}>
                    Schedule Information
                </Typography>
                <ToggleButtonGroup
                    exclusive
                    value={view}
                    onChange={(e, newView) => newView && setView(newView)}
                    sx={toggleGroupStyles}
                >
                    {['Day', 'Weekly', 'Monthly'].map((item) => (
                        <ToggleButton
                            key={item}
                            value={item.toLowerCase()}
                            sx={toggleButtonStyles}
                        >
                            {item}
                        </ToggleButton>
                    ))}
                </ToggleButtonGroup>
            </Box>
            {data.length > 0 ? (
                <ReactApexChart
                    options={chartOptions}
                    series={chartSeries}
                    type="bar"
                    height="320px"
                />
            ) : (
                <Box sx={{ height: 320, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Typography variant="body2" color="textSecondary">
                        No schedule data available
                    </Typography>
                </Box>
            )}
        </Box>
    );
};

const chartContainer = {
    p: 3,
    bgcolor: 'background.paper',
    borderRadius: 2,
    boxShadow: 1,
    width: '100%',
    height: "400px",
};

const toggleGroupStyles = {
    '& .MuiToggleButton-root': {
        border: 'none',
        color: t => t.palette.grey[500],
        '&.Mui-selected': {
            color: t => t.palette.secondary.main,
            backgroundColor: 'transparent',
            fontWeight: "bolder"
        }
    }
};

const toggleButtonStyles = {
    textTransform: 'capitalize',
    fontWeight: 500,
    px: 2,
    py: 0.5
};
export default ScheduleChart;