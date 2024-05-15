import React from 'react';
import PropTypes from 'prop-types';
import { Button } from '@mui/material';

const MuiButton = ({ type, text, color, bgColor, width, height, onClick, endIcon, variant, disabled }) => (
  <Button
    variant={variant || 'contained'}
    type={type}
    size="medium"
    disabled={disabled || false}
    sx={{
      width,
      height,
      // color: (t) => (color ? color : t.palette.common.white),
      // backgroundColor: bgColor,
      marginTop: '1.5rem',
      marginBottom: '1rem',
    }}
    endIcon={endIcon}
    onClick={(event) => (onClick !== undefined ? onClick(event) : null)}
  >
    {text}
  </Button>
);

MuiButton.propTypes = {
  text: PropTypes.string.isRequired,
  type: PropTypes.string,
  height: PropTypes.string,
  width: PropTypes.string,
  color: PropTypes.string,
  bgColor: PropTypes.string,
  onClick: PropTypes.func,
};

export default MuiButton;
