import React, { useState, useEffect } from 'react';
import { Box, Typography, Button, TextField } from '@mui/material';
import { styled } from '@mui/system';
import update from 'immutability-helper';

const CircleButton = styled(Button)(({ selected }) => ({
  minWidth: 40,
  height: 40,
  borderRadius: '50%',
  margin: '0 5px',
  backgroundColor: selected ? '#4fb6bb' : '#fff',
  color: selected ? '#fff' : '#000',
  border: selected ? '1px solid #4fb6bb' : '1px solid #ccc',
  boxShadow: selected ? '0 0 0 4px rgba(41, 121, 255, 0.3)' : 'none',
  transition: 'all 0.3s ease',
  '&:hover': {
    backgroundColor: selected ? '#4fb6bb' : '#4fb6bb',
    borderColor: '#4fb6bb',
    color: '#fff',
  },
}));

const ScaleRating = ({ index, questionCards, setQuestionCards, questionCard, language }) => {
  const [selectedValue, setSelectedValue] = useState(null);
  const [min, setMin] = useState(questionCard?.scaleRating?.min || 1);
  const [max, setMax] = useState(questionCard?.scaleRating?.max || 10);
  const [lowestText, setLowestText] = useState(questionCard?.scaleRating?.lowestText || 'Worst');
  const [highestText, setHighestText] = useState(questionCard?.scaleRating?.highestText || 'Best');

  const range = Array.from({ length: max - min + 1 }, (_, i) => min + i);
console.log(questionCard,"questionCard");

useEffect(() => {
  var newArr = questionCards?.map((item, qstIndex) =>
    qstIndex === index ? { 
      ...item, 
      scaleRating:  {
        min: questionCard?.scaleRating?.min || 1,
        max: questionCard?.scaleRating?.max || 10,
        lowestText:  questionCard?.scaleRating?.lowestText || 'Worst',
        highestText: questionCard?.scaleRating?.highestText || 'Best'
      }
    } : item
  );
  setQuestionCards(newArr);
}, []);

  return (
    <Box sx={{ backgroundColor: '#ffffff', p: 3, borderRadius: 2 }}>
      {/* Rating Scale */}
      <Box display="flex" alignItems="center" justifyContent="center" mb={2} flexWrap="wrap">
        <Typography variant="caption" color="textSecondary" sx={{ mr: 1 }}>
          {lowestText}
        </Typography>

        {range.map((value) => (
          <CircleButton
            key={value}
            selected={selectedValue === value}
            onClick={() => setSelectedValue(value)}
          >
            {value}
          </CircleButton>
        ))}

        <Typography variant="caption" color="textSecondary" sx={{ ml: 1 }}>
          {highestText}
        </Typography>
      </Box>

      <Box sx={{ borderBottom: '1px solid #eee'}} mb={3}></Box>

      
      {/* Inputs Responsive */}
      <Box
        display="flex"
        flexWrap="wrap"
        gap={2}
        justifyContent={{ xs: 'center', md: 'flex-start' }}
      >
        <TextField
          label="Lowest Rating Text"
          value={lowestText}
          size="small"
          sx={{ flex: '1 1 200px' }}
          onChange={(e) => {
            const newValue = e.target.value;
            setLowestText(newValue);
            setQuestionCards(prevCards =>
              update(prevCards, {
                [index]: {
                  scaleRating: {
                    lowestText: { $set: newValue }
                  }
                }
              })
            );
          }}
        />
        <TextField
          label="Highest Rating Text"
          value={highestText}
          size="small"
          sx={{ flex: '1 1 200px' }}
          onChange={(e) => {
            const newValue = e.target.value;
            setHighestText(newValue);
            setQuestionCards(prevCards =>
              update(prevCards, {
                [index]: {
                  scaleRating: {
                    highestText: { $set: newValue }
                  }
                }
              })
            );
          }}
        />
        <TextField
          label="Lowest Rating Value"
          type="number"
          value={min}
          size="small"
          sx={{ flex: '1 1 200px' }}
          onChange={(e) => {
            const newValue = Number(e.target.value);
            setMin(newValue);
            setQuestionCards(prevCards =>
              update(prevCards, {
                [index]: {
                  scaleRating: {
                    min: { $set: newValue }
                  }
                }
              })
            );
          }}
        />
        <TextField
          label="Highest Rating Value"
          type="number"
          value={max}
          size="small"
          sx={{ flex: '1 1 200px' }}
          onChange={(e) => {
            const newValue = Number(e.target.value);
            setMax(newValue);
            setQuestionCards(prevCards =>
              update(prevCards, {
                [index]: {
                  scaleRating: {
                    max: { $set: newValue }
                  }
                }
              })
            );
          }}
        />
      </Box>
    </Box>
  );
};

export default ScaleRating;