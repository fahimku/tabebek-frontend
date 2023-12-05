import React from 'react';
// import { holidayImage } from 'src/constants/images';
import { Box } from '@mui/material';

const HolidayCard = ({ cardText }) => {
  return (
    <Box
      sx={{
        position: 'absolute',
        left: ' 50%',
        top: '50%',
        transform: 'translate(-50%,-50%)',
        boxShadow:
          '0px 2px 1px -1px rgba(0,0,0,0.2), 0px 1px 1px 0px rgba(0,0,0,0.14), 0px 1px 3px 0px rgba(0,0,0,0.12)',
        borderRadius: '5px',
        backgroundColor: '#fff',
        width: '20rem',
        height: '15rem',
        zIndex: 1,
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          left: ' 50%',
          top: '50%',
          transform: 'translate(-50%,-50%)',
          fontWeight: 'bold',
          fontSize: '2rem',
          //   color: 'white',
        }}
      >
        {cardText}
      </Box>
      {/* <img src={holidayImage} alt="holidayImage" width="100%" height="100%" /> */}
    </Box>
  );
};

export default HolidayCard;
