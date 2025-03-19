// WeekView.jsx
import { Box } from '@mui/material';
import { DayItem } from './DayItem';

export const WeekView = ({ days, selectedDate, onDateSelect }) => (
    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        {days.map((day, index) => (
            <DayItem
                key={index}
                day={day}
                selectedDate={selectedDate}
                onClick={() => onDateSelect(day)}
            />
        ))}
    </Box>
);