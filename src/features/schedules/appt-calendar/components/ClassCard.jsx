import React from 'react';
import { Box, Typography } from '@mui/material';
import Groups2Icon from '@mui/icons-material/Groups2';

const ClassCard = ({ event }) => {
  return (
    <Box sx={classCardStyle}>
      <Groups2Icon className="genderIconStyle" />
      <Typography component="p">{event?.title}</Typography>
    </Box>
  );
};
export default ClassCard;

const classCardStyle = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  '.MuiTypography-root': {
    mx: '.5rem',
  },
  genderIconStyle: {
    fontSize: '1.3rem',
    color: '#f33cc7 !important',
  },
};
