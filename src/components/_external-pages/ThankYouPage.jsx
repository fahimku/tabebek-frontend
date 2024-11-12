import { Box, Typography } from '@mui/material';
import React from 'react';
import { thankYouImage } from 'src/constants/images';

const ThankYouPage = () => {
  return (
    <>
      <Box
        sx={{
          backgroundColor: '#fff',
          padding: 4,
          borderRadius: 2,
          maxWidth: '1000px',
          margin: '5rem auto',
          boxShadow: '0px 1px 2px rgba(25, 39, 52, .05), 0px 0px 4px rgba(25, 39, 52, .1)',
          textAlign: 'center',
        }}
      >
        <Box display="flex" justifyContent="center" alignItems="center" mb={2}>
          <img src={thankYouImage} alt="thank you check icon" width="153" height="156" />
        </Box>
        <Typography variant="h3" mb={1}>
          Thank You!
        </Typography>
        <Typography variant="p" mb={2}>
          Your submission has been received.
        </Typography>
      </Box>
    </>
  );
};

export default ThankYouPage;
