import React from 'react';
import ClickAwayListener from '@mui/material/ClickAwayListener';
import { Box, IconButton, Typography } from '@mui/material';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import { HtmlTooltip } from 'src/services/shared/sharedStyle';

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
          <HtmlTooltip
            title={
              <Typography variant="caption" color="inherit">
                {title}
              </Typography>
            }
            arrow
          >
            <IconButton
              sx={{
                '.MuiSvgIcon-root': {
                  fontSize: '1rem',
                },
              }}
            >
              <InfoOutlinedIcon />
            </IconButton>
          </HtmlTooltip>
        </div>
      ) : (
        <ClickAwayListener onClickAway={handleTooltipClose}>
          <div>
            <HtmlTooltip
              open={open}
              title={
                <Typography variant="caption" color="inherit">
                  {title}
                </Typography>
              }
              arrow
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
            </HtmlTooltip>
          </div>
        </ClickAwayListener>
      )}
    </>
  );
};

export default ShowInfoIcon;
