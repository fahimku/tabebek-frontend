import React from 'react';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import PropTypes from 'prop-types';
import DialogTitle from '@mui/material/DialogTitle';
import ClearIcon from '@mui/icons-material/Clear';
import { IconButton } from '@mui/material';
import MuiButton from '../../form/MuiButton';

const MuiModal = (props) => {
  const { children, open, close, isdelete, title, size, text1, text2, ...other } = props;

  return (
    <Dialog
      maxWidth={size || 'xs'}
      // onClose={() => close()}
      fullWidth
      aria-labelledby="title"
      open={open}
    >
      <DialogTitle sx={headerWrapper} {...other}>
        {title}
        {close ? (
          <IconButton aria-label="close" onClick={close} sx={iconWrapper}>
            <ClearIcon sx={{ color: '#F44336' }} />
          </IconButton>
        ) : null}
      </DialogTitle>
      <DialogContent sx={contentWrapper}>{children}</DialogContent>
      <DialogActions sx={footerWrapper}>
        <MuiButton variant="outlined" text={text1 ? text1 : 'Cancel'} width="100px" onClick={() => close()} />
        <MuiButton text={text2 ? text2 : 'Delete'} width="100px" onClick={() => isdelete(true)} />
      </DialogActions>
    </Dialog>
  );
};

MuiModal.propTypes = {
  children: PropTypes.node,
  close: PropTypes.func.isRequired,
  open: PropTypes.func.isRequired,
  title: PropTypes.string,
  size: PropTypes.string,
};

export default MuiModal;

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
  color: (theme) => theme.palette.gray[500],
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
