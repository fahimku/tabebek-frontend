import { Grid, Box } from '@mui/material'
import React from 'react'
import AppointmentsOverview from './AppointmentsOverview'
import ScheduledCard from './ScheduledCard'

const AppointmentInformations = () => {
    return (
        <Box>

            <Grid container spacing={2}  >
                <Grid item xs={12} xl={4}>
                    <AppointmentsOverview />
                </Grid>
                <Grid item xs={12} xl={8}>
                    <ScheduledCard />
                    {/* <AppointmentsOverview /> */}
                </Grid>
            </Grid>
        </Box >
    )
}

export default AppointmentInformations