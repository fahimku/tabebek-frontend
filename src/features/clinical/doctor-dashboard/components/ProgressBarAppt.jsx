import { LinearProgress, Box, Typography } from "@mui/material";
import { useSelector } from "react-redux";
import { calculateTimeMinutes, calculateTimeSlotMinutes } from "src/constants/helper";

const ProgressBarAppt = () => {
    const { doctorDashboardViewList } = useSelector(state => state.DoctorDashboardSlice);


    const totalRosterMinutes = calculateTimeSlotMinutes(doctorDashboardViewList?.user_roster?.roster);
    const totalBookingMinutesAppointment = calculateTimeMinutes(doctorDashboardViewList?.user_roster?.book_time);
    const totalClassBookingMinutes = calculateTimeMinutes(doctorDashboardViewList?.user_roster?.class_time)
    const totalBreakTimeMinutes = calculateTimeMinutes(doctorDashboardViewList?.user_roster?.temp_break);
    const totalCustomBreakMinutes = calculateTimeMinutes(doctorDashboardViewList?.user_roster?.custom_break)

    const totalSceduledMinutes = totalRosterMinutes - totalCustomBreakMinutes - totalBreakTimeMinutes;
    const totalBookedMinutes = totalBookingMinutesAppointment + totalClassBookingMinutes;

    console.log({ totalSceduledMinutes, totalBookedMinutes })

    const progressValue = Math.ceil((totalBookedMinutes / totalSceduledMinutes) * 100) || 0;
    const remainingValue = 100 - progressValue;
    return (
        <Box position="relative" width="100%">
            {/* Progress Bar */}
            <LinearProgress
                value={progressValue}
                variant="determinate"
                sx={{
                    height: 20,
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
                <Typography variant="caption" color="white" sx={{ fontSize: "12px", textAlign: "center", ml: `${progressValue / 2.5}%` }}>
                    {progressValue}%
                </Typography>

                {/* Unfilled Percentage (Right) */}
                {remainingValue > 11 && (
                    <Typography variant="caption" color="secondary" sx={{ fontSize: "12px", textAlign: "center", mr: `${remainingValue / 2.5}%` }} >
                        {remainingValue}%
                    </Typography>
                )}
            </Box>
        </Box>
    );
};

export default ProgressBarAppt;
