// Sidebar.js
import React from 'react';
import { Drawer, Box, Toolbar, Tabs, Tab, useMediaQuery } from '@mui/material';

const drawerWidth = 240;

const Sidebar = ({ mobileOpen, handleDrawerToggle, tabIndex, setTabIndex, tabs }) => {
  const isMobile = useMediaQuery('(max-width:600px)');

  const handleTabChange = (event, newValue) => {
    setTabIndex(newValue);
  };

  return (
    <Box
      component="nav"
      sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
      aria-label="mailbox folders"
    >
      <Drawer
        variant={isMobile ? "temporary" : "permanent"}
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true, // Better open performance on mobile.
        }}
        sx={{
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: drawerWidth,
          },
        }}
      >
        <Toolbar />
        <Tabs
          orientation="vertical"
          value={tabIndex}
          onChange={handleTabChange}
          aria-label="Vertical tabs example"
          sx={{
            borderRight: 1,
            borderColor: 'divider',
            '& .MuiTab-root': {
              textAlign: 'left',
              alignItems: 'flex-start',
              borderLeft: '5px solid transparent',
            },
            '& .Mui-selected': {
              borderLeft: '5px solid blue',
            },
          }}
        >
          {tabs.map((tab, index) => (
            <Tab key={index} label={tab.label} />
          ))}
        </Tabs>
      </Drawer>
    </Box>
  );
};

export default Sidebar;
