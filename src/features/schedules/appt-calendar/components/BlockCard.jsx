import React from 'react';
import { Box, Typography } from '@mui/material';
import Groups2Icon from '@mui/icons-material/Groups2';

const BlockCard = ({ event }) => {
  return (
    <Box sx={blockCardStyle}>
      <Typography component="p">{event?.title}</Typography>
    </Box>
  );
};
export default BlockCard;

const blockCardStyle = {
  display: 'flex',
  // justifyContent: 'center',
  alignItems: 'center',
};
