import { Box, Checkbox, Grid, Typography } from '@mui/material';
import React from 'react';

import update from 'immutability-helper';
import { Rating } from 'react-simple-star-rating';
import styled from '@emotion/styled';

const SubPatientTNoteStarsRating = ({ index, questionCard, setQuestionCards, control }) => {
  const handleInputAreaChange = (newValue) => {
    const valueToSet = newValue === questionCard?.questionAns ? 0 : newValue;
    setQuestionCards((prevCards) => {
      return update(prevCards, { [index]: { $merge: { questionAns: valueToSet } } });
    });
  };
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
    <Box sx={{ border: '1px solid #e0e0e0', borderRadius: '0.3125rem', my: 1 }}>
      <Box p={1}>
        <Typography variant="h6">Ratings</Typography>
      </Box>
      <Box display={'flex'} justifyContent={'center'}>
        <StyledRating
          value={questionCard?.questionAns || 0}
          initialValue={questionCard?.questionAns || 0}
          onClick={handleInputAreaChange}
          name="customized-color"
        />
      </Box>
    </Box>
  );
};

export default SubPatientTNoteStarsRating;
