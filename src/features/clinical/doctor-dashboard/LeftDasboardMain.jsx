import { Box, Grid, Stack } from '@mui/material'
import React from 'react'
import DashboardWelcomeCard from './components/DashboardWelcomeCard'
import ReportOverview from './components/ReportOverview'
import AppointmentInformations from './components/AppointmentInformations'
import BookedAppointment from './components/BookedAppointment'
import MoreDetailsInformations from './components/MoreDetailsInformations'

const LeftDasboardMain = () => {
    return (
        <Stack spacing={2} direction={"column"} sx={{ padding: t => t.spacing(2), background: t => t.palette.primary.lighter }} >
            <DashboardWelcomeCard />
            <ReportOverview />
            <AppointmentInformations />
            <BookedAppointment />
            <MoreDetailsInformations />
        </Stack>
    )
}

export default LeftDasboardMain