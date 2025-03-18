import { Box, Divider, LinearProgress, Typography } from '@mui/material'
import React from 'react'

const DoctorPackages = () => {
    const packagesData = [
        {
            id: 1,
            type: "Completed",
            progressValue: 70
        },
        {
            id: 2,
            type: "In-Progress",
            progressValue: 20
        },
        {
            id: 3,
            type: "Closed",
            progressValue: 10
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
                    Total Count = 100
                </Typography>
                {packagesData.map(item => (
                    <ProgressPackage key={item.id} progressValue={item.progressValue} type={item.type} />
                ))}
            </Box>
        </Box>
    )
}

export default DoctorPackages

const ProgressPackage = ({ progressValue, type }) => {
    return (
        <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 2, width: "100%" }} >
            <Typography variant='caption' sx={{ fontWeight: 600, width: "100px" }}>
                {type}
            </Typography>
            <Box sx={{ position: "relative", width: "60%" }}>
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
                        sx={{ fontSize: "10px", fontWeight: 600, color: t => t.palette.secondary.main, px: 0.5, borderRadius: 1 }}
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
