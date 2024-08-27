import React from 'react';
import { Rating } from 'react-simple-star-rating';
import styled from '@emotion/styled';
import { Box } from '@material-ui/core';

const StarRating = () => {
  const StyledRating = styled(Rating)({
    '& .MuiRating-iconFilled': {
      color: '#ff6d75',
    },
    '& .MuiRating-iconHover': {
      color: '#ff6d75', // Same color as filled, no visible hover effect
      pointerEvents: 'none', // Disable pointer events to prevent any hover action
    },
    '& .MuiRating-iconEmpty': {
      color: '#ff6d75', // Ensure empty icons also match the filled color
      pointerEvents: 'none', // Disable pointer events to ensure consistency
    },
  });

  return (
    <Box display="flex" justifyContent="center">
      <StyledRating disableFillHover={true} disabled name="customized-color" />
    </Box>
  );
};

export default StarRating;
