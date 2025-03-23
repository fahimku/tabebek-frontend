import { Box, Divider, LinearProgress, Typography } from '@mui/material'
import React from 'react'
import { useSelector } from 'react-redux';

const DoctorPackages = () => {
    const { doctorDashboardViewList } = useSelector(state => state.DoctorDashboardSlice);

    const packageDetail = doctorDashboardViewList?.package_detail;
    const totalCount = packageDetail?.package_total_count || 0;

    const packagesData = [
        {
            id: 1,
            type: "Completed",
            progressValue: doctorDashboardViewList?.pacakge_detail?.package_completed_count
        },
        {
            id: 2,
            type: "In-Progress",
            progressValue: doctorDashboardViewList?.pacakge_detail?.package_InProcess_count
        },
        {
            id: 3,
            type: "Closed",
            progressValue: doctorDashboardViewList?.pacakge_detail?.package_closed_count
        }
    ];

    return (
        <Box sx={{ p: t => t.spacing(3, 2), bgcolor: t => t.palette.primary.lighter, display: "flex", flexDirection: "column", mt: 1 }} >
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }} >
                <Typography variant='h6' sx={{ padding: t => t.spacing(0.5, 2) }} >
                    My Packages
                </Typography>
                <Box component={"a"} sx={{ cursor: "pointer" }} >
                    <Typography variant='subtitle2' color="secondary">
                        View Full Reports
                    </Typography>
                </Box>
            </Box>
            <Divider variant='fullWidth' orientation='horizontal' />
            <Box mt={4} sx={{ display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 3 }} >
                <Typography variant="h6">
                    Total Count = {doctorDashboardViewList?.pacakge_detail?.package_total_count}
                </Typography>
                {packagesData.map(item => (
                    <ProgressPackage key={item.id} count={item.progressValue} type={item.type} total={totalCount} />
                ))}
            </Box>
        </Box>
    )
}

export default DoctorPackages

const ProgressPackage = ({ count, type, total }) => {
    const progressValue = total > 0 ? Math.round((count / total) * 100) : 0;
    return (
        <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 2, width: "100%" }} >
            <Typography variant='caption' sx={{ fontWeight: 600, width: "100px" }}>
                {type}
            </Typography>
            <Box sx={{
                position: "relative", width: "60%", "& .css-b7cs44-MuiLinearProgress-root": {
                    left: "-2px !important"
                }
            }}>
                {/* Progress Bar */}
                <LinearProgress
                    value={progressValue}
                    variant="determinate"
                    sx={{
                        height: 15,
                        borderRadius: 3,
                        width: "100%",
                        backgroundColor: "#fff",
                        border: "1px solid #d4d4d4",
                        left: "-2px",
                        "& .MuiLinearProgress-bar": {
                            backgroundColor: (theme) => theme.palette.primary.main,
                            transition: "width 0.5s ease-in-out",
                        },


                    }}
                />

                {/* Text Overlay (Shows progress percentage) */}
                <Box
                    position="absolute"
                    top="50%"
                    left="50%"
                    width="100%"
                    display="flex"
                    justifyContent="center"
                    alignItems="center"
                    sx={{ transform: "translate(-50%, -50%)", px: 2 }}
                >
                    <Typography
                        variant="caption"
                        sx={{ fontSize: "10px", fontWeight: 600, color: t => t.palette.secondary.main, borderRadius: 1 }}
                    >
                        {progressValue}%
                    </Typography>
                </Box>
            </Box>
            <Typography variant='caption' sx={{ fontWeight: 600 }}>
                {progressValue}
            </Typography>
        </Box>
    )
}
