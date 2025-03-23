import { ArrowForward } from '@mui/icons-material';
import { Box, Grid, Typography } from '@mui/material';
import { useSelector } from 'react-redux';
import { referralImg, referralPatientImg, winnerImg } from 'src/constants/images.js';
const TotalReferral = (
    <Box
        sx={{
            position: 'relative',
            height: '110px',
            width: '100%',
            bgcolor: (t) => t.palette.primary.main,
            borderRadius: '8px',
            boxShadow: 1,
            color: 'White',
            p: 2,
            overflow: 'visible',
        }}
    >
        {/* Text Container */}
        <Box
            sx={{
                maxWidth: '50%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                position: 'relative',
                zIndex: 2,
            }}
        >
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Total Referral Card
            </Typography>
        </Box>

        {/* Image Container */}
        <Box
            sx={{
                position: 'absolute',
                right: 0,
                bottom: 0,
                height: '130px',
                width: 'auto',
                zIndex: 1,
                transform: 'translateY(0px)',
            }}
        >
            <img
                src={referralImg} // Replace with your image path
                alt="details"
                style={{
                    height: '100%',
                    width: 'auto',
                    objectFit: 'cover',
                }}
            />
        </Box>
    </Box>
);

const InReferrlView = () => {
    const { doctorDashboardViewList } = useSelector(state => state.DoctorDashboardSlice);

    return (
        <Box
            sx={{
                p: 2,
                display: 'flex',
                justifyContent: 'space-between',
                height: '110px',
                borderRadius: 1,
                alignItems: 'center',
                border: (t) => `2px solid ${t.palette.primary.main}`,
                color: (t) => t.palette.primary.main,
            }}
        >
            <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                <Typography variant="h6">
                    {doctorDashboardViewList?.refferal_detail?.refferal_count}
                </Typography>
                <Typography variant="subtitle1">Referrals</Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, cursor: 'pointer' }}>
                    <Typography variant="body1" sx={{ color: (t) => t.palette.grey[600], fontSize: 12, fontWeight: 600 }}>
                        View Details
                    </Typography>
                    <ArrowForward sx={{ color: (t) => t.palette.grey[600], fontSize: 12, fontWeight: 600 }} />
                </Box>
            </Box>
            <img src={referralPatientImg} />
        </Box>
    )
}

const WinnerReferral = () => {
    const { doctorDashboardViewList } = useSelector(state => state.DoctorDashboardSlice);

    return (
        <Box
            sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                background: '#fff',
                borderRadius: 1,
                p: 2,
                height: '110px',
            }}
        >
            <img src={winnerImg} />
            <Box sx={{ display: "flex", flexDirection: "column" }} >
                <Typography variant='h6' sx={{ color: t => t.palette.secondary.main }} >
                    {doctorDashboardViewList?.refferal_detail?.refferal_incentive}
                </Typography>
                <Typography variant="subtitle1" sx={{ fontSize: "12px", color: t => t.palette.grey[600], fontWeight: 600 }}>
                    Referral Incentive
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.25, cursor: 'pointer' }}>
                    <Typography variant="body1" sx={{ color: "#1782B3", fontSize: 12, fontWeight: 600 }}>
                        See Reports
                    </Typography>
                    <ArrowForward sx={{ color: "#1782B3", fontSize: 12, fontWeight: 600 }} />
                </Box>
            </Box>
        </Box>
    )
}

const MoreDetailsInformations = () => {
    return (
        <Box sx={{ width: "100%" }} >
            <Grid container spacing={2}  >
                <Grid item xs={12} md={6} lg={4} >
                    {TotalReferral}
                </Grid>
                <Grid item xs={12} md={6} lg={4} >
                    <InReferrlView />
                </Grid>
                <Grid item xs={12} md={6} lg={4} >
                    <WinnerReferral />
                </Grid>
            </Grid>
        </Box>
    );
};

export default MoreDetailsInformations;
