import React from 'react';
import PropTypes from 'prop-types';
import { Button } from '@mui/material';
import { t } from 'i18next';

const MuiSubmitBtn = ({
  type,
  text,
  color,
  bgColor,
  width,
  height,
  onClick,
  endIcon,
  variant,
  startIcon,
  disabled,
  marginLeft,
  textSize,
  id,
}) => (
  <Button
    variant={variant}
    type={type}
    id={id}
    size="medium"
    disabled={disabled}
    sx={{
      width,
      height,
      color: (t) => (variant === 'text' ? t.palette.primary.main : color),
      backgroundColor: (t) => (variant === 'text' ? t.palette.primary.lighter : bgColor),
      marginLeft: marginLeft || '.5rem',
      textTransform: 'capitalize',
      fontSize: textSize,
      '&:hover': {
        color: (t) => (variant === 'text' ? t.palette.common.white : color),
        backgroundColor: (t) => (variant === 'text' ? t.palette.primary.light : bgColor),
      },
    }}
    startIcon={startIcon}
    endIcon={endIcon}
    onClick={(event) => onClick(event)}
  >
    {text}
  </Button>
);

MuiSubmitBtn.propTypes = {
  variant: PropTypes.string,
  textSize: PropTypes.string,
  text: PropTypes.string,
  type: PropTypes.string,
  height: PropTypes.string,
  width: PropTypes.string,
  color: PropTypes.string,
  bgColor: PropTypes.string,
  onClick: PropTypes.func,
};

MuiSubmitBtn.defaultProps = {
  variant: 'outlined',
  text: 'submit',
  type: t('submit'),
  width: 'auto',
  height: '2.5rem',
  textSize: '14px',
  id: '',
  onClick: () => null,
};

export default MuiSubmitBtn;
