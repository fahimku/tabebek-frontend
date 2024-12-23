import React from 'react';
import { styled } from '@mui/material/styles';

const Dot = styled('div')(({ theme, color }) => ({
  width: 10,
  height: 10,
  borderRadius: '50%',
  backgroundColor: color,
  margin: 5,
  animation: 'blink 1s infinite',
  '@keyframes blink': {
    '0%': { opacity: 1 },
    '50%': { opacity: 0 },
    '100%': { opacity: 1 },
  },
}));

const BlinkingDot = ({ color }) => {
  return <Dot color={color} />;
};

export default BlinkingDot;
