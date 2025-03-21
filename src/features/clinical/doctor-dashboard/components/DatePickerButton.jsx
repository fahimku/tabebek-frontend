// DatePickerButton.jsx
import { useState, useRef, useEffect } from 'react';
import { Box, Button } from '@mui/material';
import DatePicker from 'react-datepicker';
import { Event } from '@mui/icons-material';

export const DatePickerButton = ({ selectedDate, onDateChange }) => {
    const [isOpen, setIsOpen] = useState(false);
    const buttonRef = useRef(null);
    const calendarRef = useRef(null);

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

    const formatButtonText = (date) =>
        date.toLocaleDateString('en-US', { month: 'short' });

    return (
        <Box ref={calendarRef} sx={{ position: "relative" }} >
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
                    onChange={onDateChange}
                    inline
                    popperClassName="custom-datepicker-popper"
                    calendarClassName="custom-calendar"
                    showPopperArrow={false}
                    dateFormat="dd/MM/yyyy"
                />
            )}
        </Box>
    );
};

// Updated CSS styles
const customDatepickerStyles = `
.custom-datepicker-popper {
    z-index: 9999;
    box-shadow: 0 4px 20px rgba(0,0,0,0.15);
    border-radius: 8px;
    margin-top: 8px !important;
    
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
    left:-170%;
    top:100%;
    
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