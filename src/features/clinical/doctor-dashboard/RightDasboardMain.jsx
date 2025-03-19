import { Divider, Stack } from '@mui/material'
import React from 'react'
import DoctorPackages from './components/DoctorPackages'
import TopPatients from "./components/TopPatients"
import RecentAppointments from "./components/RecentAppointments"
import UpcomingAppointments from "./components/UpcomingAppointments"
import ScheduleAppointment from "./components/ScheduleAppointment"

const RightDasboardMain = () => {
  return (
    <Stack direction={"column"}>
      <ScheduleAppointment />
      <UpcomingAppointments />
      <Divider variant='fullWidth' sx={{ height: 4, bgcolor: t => t.palette.secondary.main }} orientation='horizontal' />
      <RecentAppointments />
      <TopPatients />
      <DoctorPackages />
    </Stack>
  )
}

export default RightDasboardMain