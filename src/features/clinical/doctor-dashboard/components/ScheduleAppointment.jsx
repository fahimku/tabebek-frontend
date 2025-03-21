import { Event, KeyboardArrowLeft, KeyboardArrowRight } from '@mui/icons-material';
import { Box, Button, IconButton, Stack, Typography } from '@mui/material';
import React, { useState, useEffect, useRef } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

const ScheduleAppointment = () => {
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [days, setDays] = useState([]);
    const [isOpen, setIsOpen] = useState(false);
    const calendarRef = useRef(null);
    const buttonRef = useRef(null);

    // Generate week days
    const generateDays = (date) => {
        const startDate = new Date(date);
        startDate.setDate(startDate.getDate() - 3);
        return Array.from({ length: 7 }).map((_, index) => {
            const day = new Date(startDate);
            day.setDate(day.getDate() + index);
            return day;
        });
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (calendarRef.current &&
                !calendarRef.current.contains(event.target) &&
                !buttonRef.current.contains(event.target)
            ) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => {
        setDays(generateDays(selectedDate));
    }, [selectedDate]);

    const handleDateChange = (date) => {
        setSelectedDate(date);
        setIsOpen(false);
    };

    const handlePreviousDay = () => {
        const newDate = new Date(selectedDate);
        newDate.setDate(newDate.getDate() - 1);
        setSelectedDate(newDate);
    };

    const handleNextDay = () => {
        const newDate = new Date(selectedDate);
        newDate.setDate(newDate.getDate() + 1);
        setSelectedDate(newDate);
    };

    const formatButtonText = (date) => {
        return date.toLocaleDateString('en-US', { month: 'short' });
    };

    const isSameDay = (date1, date2) => {
        return date1.getDate() === date2.getDate() &&
            date1.getMonth() === date2.getMonth() &&
            date1.getFullYear() === date2.getFullYear();
    };

    return (
        <Box sx={{ p: t => t.spacing(2, 3.5), display: "flex", flexDirection: "column" }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
                <Stack direction={"row"} alignItems={"center"}>
                    <Typography variant='h6'>
                        Calendar
                    </Typography>
                    <Stack direction={"row"}>
                        <IconButton size="small" onClick={handlePreviousDay}>
                            <KeyboardArrowLeft />
                        </IconButton>
                        <IconButton size='small' onClick={handleNextDay}>
                            <KeyboardArrowRight />
                        </IconButton>
                    </Stack>
                </Stack>
                <Box position="relative" ref={calendarRef}>
                    <Button
                        variant="contained"
                        endIcon={<Event />}
                        onClick={() => setIsOpen(!isOpen)}
                        ref={buttonRef}
                        sx={{
                            bgcolor: 'primary.main',
                            color: 'common.white',
                            '&:hover': { bgcolor: 'primary.dark' }
                        }}
                    >
                        {formatButtonText(selectedDate)}
                    </Button>

                    {isOpen && (
                        <DatePicker
                            selected={selectedDate}
                            onChange={handleDateChange}
                            inline
                            popperPlacement="bottom-end"
                            popperModifiers={[
                                {
                                    name: 'preventOverflow',
                                    options: {
                                        altAxis: true,
                                        tether: false,
                                        padding: 10,
                                    },
                                },
                                {
                                    name: 'offset',
                                    options: {
                                        offset: [0, 10],
                                    },
                                }
                            ]}
                            popperClassName="custom-datepicker-popper"
                            calendarClassName="custom-calendar"
                            showPopperArrow={false}
                            dateFormat="dd/MM/yyyy"
                        />
                    )}
                </Box>
            </Box>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }} >
                {days.map((day, index) => (
                    <Stack
                        key={index}
                        direction={'column'}
                        gap={1}
                        textAlign={"center"}
                        sx={{
                            borderRadius: 2,
                            padding: "8px",
                            bgcolor: isSameDay(day, selectedDate) ? 'primary.main' : 'transparent',
                            color: isSameDay(day, selectedDate) ? 'common.white' : 'text.primary',
                            width: '100%',
                            transition: "all 0.3s ease-in-out",
                            cursor: 'pointer'
                        }}
                        onClick={() => setSelectedDate(day)}
                    >
                        <Typography variant="body1">
                            {day.toLocaleDateString('en-US', { weekday: 'short' })}
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                            {day.getDate()}
                        </Typography>
                    </Stack>
                ))}
            </Box>
        </Box>
    );
};

export default ScheduleAppointment;

// Updated CSS styles
const customDatepickerStyles = `
.custom-datepicker-popper {
    z-index: 9999;
    box-shadow: 0 4px 20px rgba(0,0,0,0.15);
    border-radius: 8px;
    margin-top: 8px !important;
    position: absolute;
    right: 0;
    top: 100% !important;
    
    &::before {
        content: '';
        position: absolute;
        top: -8px;
        right: 20px;
        border-left: 8px solid transparent;
        border-right: 8px solid transparent;
        border-bottom: 8px solid #fff;
        filter: drop-shadow(0 -2px 2px rgba(0,0,0,0.05));
    }
}

.custom-calendar {
    border: 1px solid #e0e0e0 !important;
    border-radius: 8px !important;
    padding: 12px;
    background: white;
    position:absolute;
    top:100%;
    left:-200%;
    
    .react-datepicker__header {
        background: transparent;
        border: none;
        padding: 0;
    }
    
    .react-datepicker__day--selected {
        background-color: #4fb6bb !important;
        color: white !important;
        border-radius: 8px;
    }
    
    .react-datepicker__day--keyboard-selected {
        background-color: transparent;
        color: inherit;
    }
    
    .react-datepicker__navigation {
        top: 10px;
    }
}
`;
// Inject the styles
const styleSheet = document.createElement('style');
styleSheet.innerText = customDatepickerStyles;
document.head.appendChild(styleSheet);