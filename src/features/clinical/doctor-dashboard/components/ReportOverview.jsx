import { ArrowDropDown, ArrowDropUp } from '@mui/icons-material';
import { Box, Grid, IconButton, Menu, MenuItem, Typography } from '@mui/material'
import React, { useState } from 'react'
import OverviewCard from './OverviewCard';
import { totalpatientImg } from "src/constants/images.js"

const ReportOverview = () => {
    const [anchorEl, setAnchorEl] = useState(null);
    const [selectedValue, setSelectedValue] = useState("Present Day"); // Default value

    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = (value) => {
        if (value) setSelectedValue(value); // Update selected value if clicked
        setAnchorEl(null);
    };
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


const staticOverviewData = [
    {
        id: 1,
        number: 42,
        title: "Total Patients",
        imgSrc: totalpatientImg
    },
    {
        id: 12,
        number: 17,
        title: "Total Appointments",
        imgSrc: totalpatientImg
    },
    {
        id: 1,
        number: 63,
        title: "Total Consulations",
        imgSrc: totalpatientImg
    },
    {
        id: 1,
        number: 21,
        title: "Total Waiting List",
        imgSrc: totalpatientImg
    },
    {
        id: 1,
        number: 23,
        title: "Draft Notes Count",
        imgSrc: totalpatientImg
    },
    {
        id: 1,
        number: 25,
        title: "Approved Notes Count",
        imgSrc: totalpatientImg
    }
]