import { Box, Typography } from '@mui/material';
import React from 'react';
import ProgressBarAppt from './ProgressBarAppt';
import { DoctorImg } from "src/constants/images.js";
import { useSelector } from 'react-redux';

const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 18) return "Good Afternoon";
    return "Good Evening";
};

const DashboardWelcomeCard = () => {
    const { doctorDashboardViewList } = useSelector(state => state.DoctorDashboardSlice);
    const { userData } = useSelector(state => state.AuthSlice);
    return (
        <Box sx={cardWrapper}>
            {/* Left Content */}
            <Box sx={dispalyFlex}>
                <Box sx={welcomeStyle}>
                    <Box>
                        <Typography variant="h6" sx={{ fontWeight: 500 }}>
                            {getGreeting()},
                        </Typography>
                        <Typography variant="h5" sx={{ typography: { xs: 'h6', sm: 'h5' } }}>
                            Dr. {userData?.name}
                        </Typography>
                    </Box>
                    <Box sx={{ mt: { xs: 1, sm: 2 } }}>
                        <Typography variant="subtitle1" sx={{ fontSize: { xs: '0.875rem', sm: '1rem' } }}>
                            You have {doctorDashboardViewList?.today_appointment_count} Appointments today
                        </Typography>
                        <ProgressBarAppt />
                    </Box>
                </Box>
            </Box>

            {/* Image Container */}
            <Box sx={imageContainer}>
                <img src={DoctorImg} alt="doctor" style={imageStyle} />
            </Box>
        </Box>
    );
};

const cardWrapper = {
    position: 'relative',
    background: (t) => t.palette.primary.main,
    borderRadius: (t) => t.spacing(1.25),
    boxShadow: (t) => t.shadows[10],
    border: '1px solid #000',
    mt: 3,
    display: "flex",
    minHeight: { xs: '180px', sm: '200px', md: '220px' },
    justifyContent: "space-between",
    flexDirection: { xs: "column", md: "row" },
    overflow: 'visible'
};

const imageContainer = {
    position: 'absolute',
    right: { xs: "0", xl: "10%" },
    top: { xs: '-30px', sm: '-50px', md: '-30px' },
    height: { xs: '150px', sm: '200px', md: '250px' },
    width: { xs: '150px', sm: '200px', md: '250px' },
    zIndex: 1,
    mx: 'auto'
};

const imageStyle = {
    height: '100%',
    width: '100%',
    objectFit: 'contain',
    maxWidth: '100%'
};

const dispalyFlex = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    ml: { xs: 2, md: 4 },
    width: { xs: '100%', md: "60%" },
    pr: { xs: 2, md: 0 }
};

const welcomeStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    ml: { xs: 0, md: 2 },
    color: '#fff',
    pt: { xs: 4, sm: 0 }
};

export default DashboardWelcomeCard;
