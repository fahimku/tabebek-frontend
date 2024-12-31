// ResponsiveLayout.js
import React, { useState } from 'react';
import { Box, Grid, Tab, Tabs } from '@mui/material';
import RightSideArea from './RightSideArea';
import { reportTableWrapper } from 'src/features/reports/components/insuranceCompanyReports/alrajhi-report/AlrajhiReport';

const ResponsiveLayout = ({ tabs, tabIndex, setTabIndex, isHideLeftBar }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <Box sx={{ display: 'flex', width: '100%' }}>
      <Grid container spacing={2} marginTop={0}>
        {/* </Grid> */}
        {!isHideLeftBar && (
          <Grid item xs={12} md={3} display={{ xs: 'block', lg: 'block' }}>
            <Box sx={reportTableWrapper}>
              <Tabs
                orientation="vertical"
                value={tabIndex}
                aria-label="Vertical tabs example"
                sx={{
                  '& .MuiTabs-indicator': {
                    display: 'none', // Hide the default indicator
                  },
                  '& .MuiTab-root': {
                    textAlign: 'left',
                    alignItems: 'flex-start',
                    minHeight: '2.5rem',
                    padding: '8px 4px 8px 20px', // Match the padding in ListSideBarStyle
                    backgroundColor: (theme) => `${theme.palette.common.white} !important`,
                    borderRadius: '0.3125rem', // Consistent with ListSideBarStyle
                    transition: 'all 0.2s ease-in-out',
                    minWidth: '100%',
                    '&:hover': {
                      backgroundColor: (theme) => `${theme.palette.secondary.main} !important`,
                      color: (theme) => `${theme.palette.secondary.contrastText} !important`,
                    },
                    '& .MuiListItemIcon-root': {
                      // marginRight: '12px', // Align with icon styling
                      svg: {
                        fontSize: '20px',
                      },
                    },
                  },
                  '& .Mui-selected': {
                    backgroundColor: (theme) => `${theme.palette.primary.main} !important`,
                    color: (theme) => `${theme.palette.primary.contrastText} !important`,
                    borderRadius: '0.3125rem',
                  },
                }}
              >
                {tabs?.map((tab, index) => (
                  <Tab
                    disabled={tab?.isDisabled}
                    onClick={(e) => {
                      tab.handleTabChange(e, index);
                    }}
                    sx={{
                      fontSize: '1rem',
                      textTransform: 'capitalize !important',
                      minWidth: '100%',
                      my: 0.25,
                      bgcolor: 'black',
                    }}
                    key={index}
                    label={tab?.label}
                  />
                ))}
              </Tabs>
            </Box>
          </Grid>
        )}
        <Grid item xs={12} md={isHideLeftBar ? 12 : 9}>
          <RightSideArea>{tabs[tabIndex]?.content}</RightSideArea>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ResponsiveLayout;
