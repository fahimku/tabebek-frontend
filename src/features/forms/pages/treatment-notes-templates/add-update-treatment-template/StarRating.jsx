import React, { useRef } from 'react';
import { Checkbox, Grid } from '@mui/material';

import update from 'immutability-helper';

import { QuillEditor } from 'src/components/form/editor';
import { Rating } from 'react-simple-star-rating';
import styled from '@emotion/styled';
import { Box } from '@material-ui/core';

const StarRating = ({ index, questionCards, setQuestionCards, questionCard }) => {
  const reactQuillRef = useRef();

  const changeValue = (value) => {
    setQuestionCards((prevCards) => {
      return update(prevCards, { [index]: { $merge: { termsAndConditions: value } } });
    });
  };

  const StyledRating = styled(Rating)({
    '& .MuiRating-iconFilled': {
      color: '#ff6d75',
    },
    '& .MuiRating-iconHover': {
      color: '#ff3d47',
    },
  });

  return (
    <Box display={'flex'} justifyContent={'center'}>
      <StyledRating name="customized-color" defaultValue={2} />
    </Box>
  );
};

export default StarRating;
