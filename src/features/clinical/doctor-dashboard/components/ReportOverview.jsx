import { ArrowDropDown, ArrowDropUp } from '@mui/icons-material';
import { Box, Grid, IconButton, Menu, MenuItem, Typography } from '@mui/material'
import React, { useState } from 'react'
import OverviewCard from './OverviewCard';
import { totalpatientImg } from "src/constants/images.js"
import { useSelector } from 'react-redux';

const ReportOverview = () => {
    const { doctorDashboardViewList } = useSelector(state => state.DoctorDashboardSlice);

    const [anchorEl, setAnchorEl] = useState(null);
    const [selectedValue, setSelectedValue] = useState("Present Day"); // Default value

    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = (value) => {
        if (value) setSelectedValue(value); // Update selected value if clicked
        setAnchorEl(null);
    };
    const staticOverviewData = [
        {
            id: 1,
            number: doctorDashboardViewList?.patient_count || 0,
            title: "Total Patients",
            imgSrc: totalpatientImg
        },
        {
            id: 12,
            number: doctorDashboardViewList?.appointment_count || 0,
            title: "Total Appointments",
            imgSrc: totalpatientImg
        },
        {
            id: 1,
            number: doctorDashboardViewList?.consultation_count || 0,
            title: "Total consultations",
            imgSrc: totalpatientImg
        },
        {
            id: 1,
            number: doctorDashboardViewList?.waiting_count || 0,
            title: "Total Waiting List",
            imgSrc: totalpatientImg
        },
        {
            id: 1,
            number: doctorDashboardViewList?.template_count?.draft_count || 0,
            title: "Draft Notes ",
            imgSrc: totalpatientImg
        },
        {
            id: 1,
            number: doctorDashboardViewList?.template_count?.approved_count || 0,
            title: "Approved Notes ",
            imgSrc: totalpatientImg
        }
    ]
    return (
        <Box sx={reportOverviewWrapper} >
            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    m: "0 8px",
                }}
            >
                {/* Left Side - Title */}
                <Typography
                    variant="subtitle1"
                    sx={{ fontWeight: 500, color: (t) => t.palette.grey[600] }}
                >
                    Today's Report Overview
                </Typography>

                {/* Right Side - Dropdown Button */}
                <IconButton onClick={handleClick}>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                        {selectedValue}
                    </Typography>
                    {anchorEl ? <ArrowDropUp /> : <ArrowDropDown />}
                </IconButton>

                {/* Dropdown Menu */}
                <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => handleClose(null)}>
                    {["Present Day", "Weekly", "Monthly"].map((option) => (
                        <MenuItem key={option} onClick={() => handleClose(option)}>
                            {option}
                        </MenuItem>
                    ))}
                </Menu>
            </Box>
            <Grid container spacing={2} >
                {staticOverviewData?.length > 0 && staticOverviewData?.map(item => (
                    <Grid item xs={12} md={6} lg={4}  >
                        <OverviewCard item={item} key={item.id} />
                    </Grid>
                ))}
            </Grid>
        </Box>
    )
}

export default ReportOverview

const reportOverviewWrapper = {
    display: "flex",
    flexDirection: "column",
    gap: 1
}


