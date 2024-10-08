import React from 'react';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import PropTypes from 'prop-types';

import MuiButton from '../../form/MuiButton';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import { Box, Typography } from '@mui/material';
import Button from 'src/theme/overrides/Button';

const MuiInfoPopup = (props) => {
  const { children, subTitle, open, close, title, sx, size, btnTxt, ...other } = props;

  return (
    <Dialog
      maxWidth={size || 'xs'}
      onClose={() => close()}
      fullWidth
      aria-labelledby="title"
      open={open}
      sx={{ ...(sx && sx) }}
    >
      <DialogContent sx={contentWrapper}>
        <Box sx={{ width: '100%' }}>
          <Box sx={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
            <CheckCircleOutlineIcon sx={{ color: '#4fb6bb', height: '5.5rem', width: '5.5rem' }} />
          </Box>
          <Box sx={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
            <Typography variant="body1" sx={{ mt: 2, fontSize: '1.3rem', textAlign: 'center' }}>
              {title || ''}
            </Typography>
          </Box>
          <Box sx={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
            <Typography variant="body2" sx={{ mt: 2, fontSize: '1rem', textAlign: 'center' }}>
              {subTitle || ''}
            </Typography>
          </Box>
        </Box>
      </DialogContent>

      <DialogActions sx={{ ...footerWrapper, p: '0 !important' }}>
        <MuiButton text={btnTxt ? btnTxt : 'OK'} onClick={() => close()} />
      </DialogActions>
    </Dialog>
  );
};

MuiInfoPopup.propTypes = {
  children: PropTypes.node,
  close: PropTypes.func.isRequired,
  open: PropTypes.func.isRequired,
  title: PropTypes.string,
  size: PropTypes.string,
};

export default MuiInfoPopup;

const headerWrapper = {
  textAlign: 'center',
  textTransform: 'uppercase',
  letterSpacing: '7px',
  fontWeight: 'bold',
  color: (theme) => theme.palette.primary.dark,
};

const iconWrapper = {
  position: 'absolute',
  margin: '4px',
  padding: '2px',
  top: '0',
  right: '0',
  color: (theme) => theme.palette.grey,
  borderRadius: '2px',
};

const footerWrapper = {
  justifyContent: 'center',
};

const contentWrapper = {
  padding: '1rem 0',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  '.MuiTypography-root': {
    maxWidth: '20rem',
  },
};
