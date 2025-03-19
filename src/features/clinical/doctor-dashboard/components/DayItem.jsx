
import { Grow, Stack, Typography } from '@mui/material';
import { isSameDay } from 'date-fns';

export const DayItem = ({ day, selectedDate, onClick }) => {
    if (!day || !selectedDate) return null;
    const selected = isSameDay(day, selectedDate);

    return (
        <Grow in={true} timeout={500}>
            <Stack
                direction="column"
                gap={1}
                textAlign="center"
                sx={{
                    borderRadius: 2,
                    padding: "8px",
                    bgcolor: selected ? 'primary.main' : 'transparent',
                    color: selected ? 'common.white' : 'text.primary',
                    width: '100%',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease-in-out',
                    transform: selected ? 'scale(1.05)' : 'scale(1)'
                }}
                onClick={onClick}
            >
                <Typography variant="body1">
                    {day.toLocaleDateString('en-US', { weekday: 'short' })}
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 500 }}>
                    {day.getDate()}
                </Typography>
            </Stack>
        </Grow>
    );
};