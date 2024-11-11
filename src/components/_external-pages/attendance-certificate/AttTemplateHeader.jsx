import React from 'react';
import { Typography, Divider, Box } from '@mui/material';

function AttTemplateHeader({ title, buImg }) {
  return (
    <>
      {/* Header */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Typography variant="h4" fontWeight="bold">
          {title}
        </Typography>
        <img src={buImg} width="10%" alt="logoname" />
        {/* <Typography variant="body1" color="textSecondary" gutterBottom>
        You can RSVP for others too. Just do it one at a time please.
      </Typography> */}
      </Box>
      <Divider sx={{ marginY: 2 }} />
    </>
  );
}

export default AttTemplateHeader;
