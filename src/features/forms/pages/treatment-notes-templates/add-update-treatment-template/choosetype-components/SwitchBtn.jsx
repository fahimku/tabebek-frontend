import { Box } from '@mui/material';
import React from 'react';

const SwitchBtn = ({}) => {
  return (
    <Box sx={switchStyle}>
      <input type="text" className="switchInputStyle" value="Yes" disabled />
      <input type="text" className="switchInputStyle" value="No" disabled />
    </Box>
  );
};

export default SwitchBtn;

const switchStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-evenly',
  height: '3.5rem',
  backgroundColor: (t) => t.palette.gray.light,
  padding: '10px',
  borderRadius: '50px',
  width: '13rem',
  boxShadow: 'inset 0px 1px 2px 0px rgba(0, 0, 0, 0.15)',

  '.switchInputStyle': {
    width: '25%',
    height: '1.7rem',
    textAlign: 'center',
    backgroundColor: (t) => t.palette.gray.light,
    fontSize: '16px',
    border: 'none',
    ':hover': {
      backgroundColor: '#fff',
    },
  },
};
