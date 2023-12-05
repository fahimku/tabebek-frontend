import React, { forwardRef } from 'react';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import CloseIcon from '@mui/icons-material/Close';
import Slide from '@mui/material/Slide';
import { Box, DialogTitle } from '@mui/material';
import { CustomDialog } from '../../../services/shared/sharedStyle';
import ClearIcon from '@mui/icons-material/Clear';

const Transition = forwardRef((props, ref) => <Slide direction="left" ref={ref} {...props} />);

const MuiSideModal = (props) => {
  const { children, open, close, title, width, height, top, ...other } = props;

  return (
    <CustomDialog
      fullScreen
      open={open}
      width={width}
      height={height}
      top={top}
      // onClose={close}
      TransitionComponent={Transition}
    >
      <DialogTitle sx={headerWrapper} {...other}>
        {close ? (
          <IconButton aria-label="close" onClick={() => close()} sx={iconWrapper}>
            <ClearIcon sx={{ color: '#F44336' }} />
          </IconButton>
        ) : null}
        {title}
      </DialogTitle>
      {/* <Box className="customDialogTitle">
        <Typography sx={{ ml: 2, flex: 1 }} variant="h6" component="div">
          {title}
        </Typography>
        <IconButton edge="start" color="inherit" onClick={close} aria-label="close">
          <CloseIcon />
        </IconButton>
      </Box> */}
      <Box sx={{ padding: '0 25px' }}>{children}</Box>
    </CustomDialog>
  );
};
export default MuiSideModal;

const headerWrapper = {
  textTransform: 'capitalize',
  fontWeight: 'bold',
  fontSize: '1rem',
  padding: '10px 24px !important',
  color: (theme) => theme.palette.primary.dark,
  // backgroundColor: (theme) => theme.palette.gray.light,
  // marginBottom: '1rem',
};

const iconWrapper = {
  position: 'absolute',
  top: '0',
  right: '0',
  margin: '4px',
  padding: '2px',
  color: (theme) => theme.palette.gray[500],
  borderRadius: '2px',
};
