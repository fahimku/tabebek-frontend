import React from 'react';
import { styled } from '@mui/material/styles';

const LoadingText = styled('div')({
  fontWeight: 'bold',
  display: 'inline-block',
  fontFamily: 'monospace',
  fontSize: '12px',
  clipPath: 'inset(0 3ch 0 0)',
  animation: 'loadingAnimation 1s steps(4) infinite',
  '@keyframes loadingAnimation': {
    to: {
      clipPath: 'inset(0 -1ch 0 0)',
    },
  },
});

const Loading = ({ text }) => {
  return <LoadingText>{`${text}...`}</LoadingText>;
};

export default Loading;
