import { Box, ToggleButton, ToggleButtonGroup, Typography } from '@mui/material';
import moment from 'moment';
import { useEffect, useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import { useDispatch, useSelector } from 'react-redux';
import { getToday } from 'src/constants/helper';
import { GetDoctorDashboardAppt } from '../config/DoctorDashboardApi';

const ScheduleChart = () => {
    const dispatch = useDispatch();
    const { userData } = useSelector(state => state.AuthSlice);
    const { logedinBusinessunitList } = useSelector(state => state.HeaderSlice);
    const { doctorDashboardViewList, doctorDashboardAppt } = useSelector(state => state.DoctorDashboardSlice);

    const [view, setView] = useState('day');
    const data = doctorDashboardAppt?.schedule_information || [];
    // Fixed default value for roster
    const roster = doctorDashboardViewList?.user_roster?.roster || {};

    useEffect(() => {
        if (logedinBusinessunitList?.length > 0) {
            const today = moment();
            let startDate;

            switch (view.toLowerCase()) {
                case 'weekly':
                    startDate = moment().subtract(7, 'days');
                    break;
                case 'monthly':
                    startDate = moment().subtract(1, 'months');
                    break;
                default:
                    startDate = moment();
            }

            const body = {
                start_date: startDate.format("DD-MM-YYYY"),
                end_date: today.format("DD-MM-YYYY"),
                user_id: userData?.id,
                business_unit_id: logedinBusinessunitList[0]?.id
            };

            dispatch(GetDoctorDashboardAppt(body));
        }
    }, [logedinBusinessunitList, view]);

    // Format hour with proper type checking
    const formatHour = (hour) => {
        const adjustedHour = parseInt(hour, 10) % 24;
        if (adjustedHour === 0) return '12 AM';
        if (adjustedHour === 12) return '12 PM';
        return adjustedHour < 12 ?
            `${adjustedHour} AM` :
            `${adjustedHour - 12} PM`;
    };

    // Robust time slot generation
    const generateTimeSlots = () => {
        try {
            if (!roster?.start_time || !roster?.end_time) return [];

            const start = parseInt(roster.start_time.split(':')[0], 10);
            const end = parseInt(roster.end_time.split(':')[0], 10);
            if (isNaN(start) || isNaN(end)) return [];

            const slots = [];
            let currentHour = start;

            while (currentHour < end) {
                const nextHour = currentHour + 2;
                slots.push(`${formatHour(currentHour)} - ${formatHour(nextHour)}`);
                currentHour = nextHour;
            }
            return slots;
        } catch (error) {
            console.error('Error generating time slots:', error);
            return [];
        }
    };

    const timeSlots = generateTimeSlots();
    const hasValidData = timeSlots.length > 0 && data.length > 0;

    // Status series calculation with error handling
    const statusSeries = hasValidData ? data.reduce((acc, appointment) => {
        try {
            const status = appointment?.appt_status_information;
            if (!status) return acc;

            const rosterStart = parseInt(roster.start_time.split(':')[0], 10);
            const appointmentHour = parseInt(appointment.start_time.split(':')[0], 10);
            const timeIndex = Math.floor((appointmentHour - rosterStart) / 2);

            if (timeIndex < 0 || timeIndex >= timeSlots.length) return acc;

            const statusName = status.name || 'Unknown';
            if (!acc[statusName]) {
                acc[statusName] = {
                    name: statusName,
                    color: status.colour || '#cccccc',
                    data: new Array(timeSlots.length).fill(0)
                };
            }

            acc[statusName].data[timeIndex]++;
            return acc;
        } catch (error) {
            console.error('Error processing appointment:', error);
            return acc;
        }
    }, {}) : {};

    const chartOptions = {
        chart: { type: 'bar', toolbar: { show: false } },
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
            labels: { style: { fontSize: '12px' } }
        },
        tooltip: {
            y: {
                formatter: (val) => `${val} appointment${val !== 1 ? 's' : ''}`
            }
        },
        legend: { show: false }
    };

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

            {hasValidData ? (
                <ReactApexChart
                    options={chartOptions}
                    series={Object.values(statusSeries)}
                    type="bar"
                    height="320px"
                />
            ) : (
                <Box sx={{ height: 320, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Typography variant="body2" color="textSecondary">
                        {timeSlots.length === 0 ? 'Loading schedule...' : 'No appointments found'}
                    </Typography>
                </Box>
            )}
        </Box>
    );
};

// Keep the same style constants as before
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