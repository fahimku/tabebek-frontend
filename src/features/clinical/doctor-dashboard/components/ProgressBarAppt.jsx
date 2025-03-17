import { LinearProgress, Box, Typography } from "@mui/material";

const ProgressBarAppt = () => {
    const progressValue = 80; // Filled percentage
    const remainingValue = 100 - progressValue; // Unfilled percentage

    return (
        <Box position="relative" width="100%">
            {/* Progress Bar */}
            <LinearProgress
                value={progressValue}
                variant="determinate"
                sx={{
                    height: 15,
                    borderRadius: 3,
                    width: "400px",
                    mt: 1,
                    backgroundColor: "#fff",
                    border: "1px solid #d4d4d4",
                    "& .MuiLinearProgress-bar": {
                        backgroundColor: (theme) => theme.palette.secondary.main,
                        transition: "width 0.5s ease-in-out",
                    },
                }}
            />

            {/* Text Overlay (Shows 40% and 60%) */}
            <Box
                position="absolute"
                top="50%"
                left="50%"
                width="100%"
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                sx={{ transform: "translate(-50%, -50%)", px: 1 }}
            >
                <Typography variant="caption" color="white" sx={{ fontSize: "10px", textAlign: "center", ml: `${progressValue / 2.5}%` }}>
                    {progressValue}%
                </Typography>

                {/* Unfilled Percentage (Right) */}
                {remainingValue > 11 && (
                    <Typography variant="caption" color="secondary" sx={{ fontSize: "10px", textAlign: "center", mr: `${remainingValue / 2.5}%` }} >
                        {remainingValue}%
                    </Typography>
                )}
            </Box>
        </Box>
    );
};

export default ProgressBarAppt;
