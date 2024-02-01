import React from 'react';
import Tooltip from '@mui/material/Tooltip';
import ClickAwayListener from '@mui/material/ClickAwayListener';
import { Box, IconButton } from '@mui/material';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

const ShowInfoIcon = ({ title, type }) => {
  const [open, setOpen] = React.useState(false);

  const handleTooltipClose = () => {
    setOpen(false);
  };

  const handleTooltipOpen = () => {
    setOpen(!open);
  };

  return (
    <>
      {type === 'hover' ? (
        <div>
          <Tooltip title={title}>
            <IconButton
              sx={{
                '.MuiSvgIcon-root': {
                  fontSize: '1rem',
                },
              }}
            >
              <InfoOutlinedIcon />
            </IconButton>
          </Tooltip>
        </div>
      ) : (
        <ClickAwayListener onClickAway={handleTooltipClose}>
          <div>
            <Tooltip
              // PopperProps={{
              //   disablePortal: true,
              // }}
              // onClose={handleTooltipClose}
              open={open}
              // disableFocusListener
              // disableHoverListener
              // disableTouchListener
              title={title}
            >
              <IconButton
                onClick={handleTooltipOpen}
                sx={{
                  '.MuiSvgIcon-root': {
                    fontSize: '1rem',
                  },
                }}
              >
                <InfoOutlinedIcon />
              </IconButton>
            </Tooltip>
          </div>
        </ClickAwayListener>
      )}
    </>
  );
};

export default ShowInfoIcon;
