import { Box, Typography } from '@mui/material';
import React from 'react';
const OverviewCard = ({ item }) => {
    const { number, title, imgSrc } = item;
    return (
        <Box sx={overviewCardStyle}>
            <Box mt={1}>
                <Typography variant="h2"  >{number}</Typography>
                <Typography variant='body' sx={{ fontWeight: 600 }}>{title}</Typography>
            </Box>
            <Box>
                <img src={imgSrc} alt="" />
            </Box>
        </Box>
    );
};

export default OverviewCard;

const overviewCardStyle = {
    padding: (t) => t.spacing(2, 2.5),
    borderRadius: 1.25,
    background: (t) => t.palette.secondary.main,
    boxShadow: (t) => t.shadows[10],
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    color: "white"
};
