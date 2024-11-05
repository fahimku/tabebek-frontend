import React from 'react';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import PropTypes from 'prop-types';
import DialogTitle from '@mui/material/DialogTitle';
import ClearIcon from '@mui/icons-material/Clear';
import { IconButton } from '@mui/material';

const MuiDialog = (props) => {
  const { children, open, close, title, height, size, className, ...other } = props;

  return (
    <Dialog maxWidth={size} fullWidth aria-labelledby="title" open={open} className={className}>
      <DialogTitle sx={headerWrapper} {...other}>
        {title}
        {close ? (
          <IconButton aria-label="close" onClick={() => close()} sx={iconWrapper}>
            <ClearIcon color="secondary" />
          </IconButton>
        ) : null}
      </DialogTitle>
      <DialogContent
        sx={{
          minHeight: height || 'auto',
        }}
      >
        {children}
      </DialogContent>
    </Dialog>
  );
};

MuiDialog.propTypes = {
  children: PropTypes.node,
  close: PropTypes.func.isRequired,
  open: PropTypes.func.isRequired,
  title: PropTypes.string,
  size: PropTypes.string,
};

export default MuiDialog;

const headerWrapper = {
  textTransform: 'capitalize',
  fontWeight: 'bold',
  fontSize: '1rem',
  padding: '10px 24px !important',
  color: (theme) => theme.palette.primary.dark,
  // backgroundColor: (theme) => theme.palette.grey[300],
  // marginBottom: '1rem',
};

const iconWrapper = {
  position: 'absolute',
  margin: '4px',
  padding: '2px',
  top: '0',
  right: '0',
  color: (theme) => theme.palette.grey,  
  // borderRadius: '2px',
};
