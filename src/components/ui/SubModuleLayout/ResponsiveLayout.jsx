// ResponsiveLayout.js
import React, { useState } from 'react';
import { Box, CssBaseline, AppBar, Toolbar, Typography, IconButton, Grid, Tab, Tabs } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import Sidebar from './Sidebar';
import RightSideArea from './RightSideArea';
import { reportTableWrapper } from 'src/features/reports/components/insuranceCompanyReports/alrajhi-report/AlrajhiReport';

const ResponsiveLayout = ({ tabs, tabIndex, setTabIndex }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  return (
    <Box sx={{ display: 'flex' }}>
      <Grid container spacing={2} marginTop={0}>
        {/* <Grid item xs={12} display={{ xs: 'block', lg: 'none' }}>
          <TabebekSettingSideDrawer>
            <ApptMenu active={active} handleClick={handleClick} isSideBar={true} />
          </TabebekSettingSideDrawer>
        </Grid> */}

        {/* <Grid item xs={12} md={3} display={{ xs: 'none', lg: 'block' }}>
          <Box sx={reportTableWrapper}>
            <ApptMenu active={active} handleClick={handleClick} isSideBar={false} />
          </Box> */}

        {/* </Grid> */}
        <Grid item xs={12} md={3} display={{ xs: 'block', lg: 'block' }}>
          <Box sx={reportTableWrapper}>
            <Tabs
              orientation="vertical"
              value={tabIndex}
              // onChange={(e) => tabs.handleTabChange(e)}
              aria-label="Vertical tabs example"
              sx={{
                '& .MuiTabs-indicator': {
                  display: 'none',
                },
                '& .MuiTab-root': {
                  textAlign: 'left',
                  alignItems: 'flex-start',
                  borderLeft: '5px solid transparent', // Default state: transparent left border
                },
                '& .Mui-selected': {
                  borderLeft: '0.1875rem solid !important',
                  borderRadius: '5px',
                },
              }}
            >
              {tabs.map((tab, index) => (
                <Tab
                  onClick={(e) => {
                    tab.handleTabChange(e, index);
                  }}
                  sx={{ fontSize: '1rem', textTransform: 'capitalize !important' }}
                  key={index}
                  label={tab.label}
                />
              ))}
            </Tabs>
          </Box>
        </Grid>

        <Grid item xs={12} md={9}>
          <RightSideArea>{tabs[tabIndex].content}</RightSideArea>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ResponsiveLayout;
