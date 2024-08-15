// ResponsiveLayout.js
import React, { useState } from 'react';
import { Box, Grid, Tab, Tabs } from '@mui/material';
import RightSideArea from './RightSideArea';
import { reportTableWrapper } from 'src/features/reports/components/insuranceCompanyReports/alrajhi-report/AlrajhiReport';

const ResponsiveLayout = ({ tabs, tabIndex, setTabIndex, isHideLeftBar }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <Box sx={{ display: 'flex' }}>
      <Grid container spacing={2} marginTop={0}>
        {/* </Grid> */}
        {!isHideLeftBar && (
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
                    minHeight: '2.5rem',
                    borderLeft: '5px solid transparent', // Default state: transparent left border
                    '&:hover': {
                      borderLeft: '0.1875rem solid #4fb6bb !important',
                      minHeight: '2.5rem',
                      minWidth: '100%',
                      bgcolor: '#0e90a90a',
                      borderRadius: '5px',
                    },
                  },
                  '& .Mui-selected': {
                    borderLeft: '0.1875rem solid !important',
                    minHeight: '2.5rem !important',
                    minWidth: '100% !important',
                    bgcolor: '#0e90a90a',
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
        )}
        <Grid item xs={12} md={isHideLeftBar ? 12 : 9}>
          <RightSideArea>{tabs[tabIndex].content}</RightSideArea>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ResponsiveLayout;
