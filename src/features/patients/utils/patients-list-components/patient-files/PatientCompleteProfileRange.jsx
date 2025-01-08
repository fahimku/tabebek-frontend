import { Box, LinearProgress, Typography } from "@mui/material";

const PatientCompleteProfileRange = ({ row }) => {
    // const usedValue = row?.attendance_count || 0;
    // const totalValue = row?.quantity || 1; // Avoid division by zero
    // const ProgressValue = Math.min(Math.max(parseInt((usedValue / totalValue) * 100), 0), 100); // Clamp between 0-100
    const ProgressValue = 20;
    const pColor = ProgressValue <= 30 ? '#ff6f61' : ProgressValue <= 80 ? '#1e88e5' : '#43a047'; // Dynamic colors

    return (
        <Box sx={{ width: '20rem', position: 'relative', padding: '10px 0' }}>
            {/* Linear Progress Bar */}
            <LinearProgress
                variant="determinate"
                value={ProgressValue}
                sx={{
                    height: 20,
                    borderRadius: 10,
                    backgroundColor: '#e0e0e0', // Gray for unfilled part
                    '& .MuiLinearProgress-bar': {
                        transform: ProgressValue > 0 ? `translateX(-${100 - ProgressValue}%) !important` : 0,
                        backgroundColor: pColor, // Dynamic color for filled portion
                        transition: 'width 0.5s ease-in-out', // Smooth animation when filling
                    },
                }}
            />
            {/* Text Display */}
            <Typography
                variant="body2"
                sx={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    fontSize: '9px',
                    transform: 'translate(-50%, -50%)',
                    color: '#555555',
                    fontWeight: 'bold',
                }}
            >
                {ProgressValue}% Complete
            </Typography>
        </Box>
    );
};

export default PatientCompleteProfileRange;