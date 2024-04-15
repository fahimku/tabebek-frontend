import React, { useState } from 'react';
import { IconButton } from '@mui/material';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';

const ApptFilterIcons = () => {
  const [isShow, setIsShow] = useState(true);
  const handleReset = () => {};
  return (
    <>
      <IconButton
        sx={{
          backgroundColor: (t) => (isShow ? t.palette.gray.lighter : ''),
          color: (t) => (isShow ? t.palette.secondary.main : ''),
        }}
        onClick={() => setIsShow(!isShow)}
      >
        <FilterAltIcon />
      </IconButton>
      <IconButton onClick={() => handleReset()}>
        <FilterAltOffIcon />
      </IconButton>
    </>
  );
};

export default ApptFilterIcons;
