import { Box, Grid } from '@mui/material'
import React from 'react'
import AppWelcome from './components/AppWelcome'
import AppFeatured from './components/AppFeatured'
import { boxWrapper } from 'src/services/shared/sharedStyle'
import AppTotalActiveUsers from './components/AppTotalActiveUsers'
import AppTotalInstalled from './components/AppTotalInstalled'
import AppTotalDownloads from './components/AppTotalDownloads'
import AppCurrentDownload from './AppCurrentDownload'
import AppAreaInstalled from './components/AppAreaInstalled'
import AppNewInvoice from './components/AppNewInvoice'
import AppTopRelated from './AppTopRelated'

const UserDashboardMain = () => {
  return (
      <Box sx={boxWrapper}>
          <Grid container spacing={3}>
              <Grid item xs={12} md={8}>
                  <AppWelcome />
              </Grid>
              <Grid item xs={12} md={4}>
                  <AppFeatured />
              </Grid>
              <Grid item xs={12} md={4}>
                  <AppTotalActiveUsers />
              </Grid>
              <Grid item xs={12} md={4}>
                  <AppTotalInstalled />
              </Grid>
              <Grid item xs={12} md={4}>
                  <AppTotalDownloads />
              </Grid>
              <Grid item xs={12} md={4}>
                  <AppCurrentDownload />
              </Grid>
              <Grid item xs={12} md={8}>
                  <AppAreaInstalled />
              </Grid>
              <Grid item xs={12} md={8}>
                  <AppNewInvoice />
              </Grid>
              <Grid item xs={12} md={4}>
                  <AppTopRelated />
              </Grid>
                  
        </Grid>
      </Box>
  )
}

export default UserDashboardMain