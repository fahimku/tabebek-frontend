import * as React from 'react';
import Drawer from '@mui/material/Drawer';
import { Box, IconButton } from '@mui/material';
import ViewSidebarRoundedIcon from '@mui/icons-material/ViewSidebarRounded';

const TabebekSettingSideDrawer = ({ children }) => {
  const [state, setState] = React.useState(false);

  const toggleDrawer = (open) => (event) => {
    if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
      return;
    }

    setState(open);
  };

  return (
    <>
      <IconButton onClick={toggleDrawer(true)}>
        <ViewSidebarRoundedIcon />
      </IconButton>
      <Drawer
        anchor="left"
        sx={{
          zIndex: '1203',
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: '180px',
            boxSizing: 'border-box',
            transition: 'width 2s !important',
            border: 'none',
            position: 'inherit',
          },
        }}
        open={state}
        onClose={toggleDrawer(false)}
      >
        <Box role="presentation" onClick={toggleDrawer(false)} onKeyDown={toggleDrawer(false)}>
          {children}
        </Box>
      </Drawer>
    </>
  );
};

export default TabebekSettingSideDrawer;
