import React from 'react';
import Typography from '@mui/material/Typography';

const CopyRight = () => {
  return (
    <Typography
      variant="body2"
      sx={{
        marginTop: '1rem',
        fontSize: '12px',
        textAlign: 'center',
        a: {
          textDecoration: 'underline',
          color: (t) => t.palette.primary.dark,
        },
      }}
    >
      {'Copyright © '}
      <a href="https://tabebek.com" target="_blank">
        tabebek {new Date().getFullYear()}
      </a>
    </Typography>
  );
};

export default CopyRight;
