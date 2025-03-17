import { Box } from '@mui/material';
import React from 'react'

const ScheduledCard = () => {
    return (
        <Box sx={scheduledCardWrapper} >Shouka</Box>
    )
}

export default ScheduledCard;
const scheduledCardWrapper = {
    boxShadow: '0px 1px 2px rgba(25, 39, 52, .05), 0px 0px 4px rgba(25, 39, 52, .1)',
    borderRadius: '10px',
    padding: '24px',
    backgroundColor: '#fff',
    display: "flex",
    flexDirection: "column",
    gap: 2,
    height: "350px",
    width: "100%"
};