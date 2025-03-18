import { Stack } from '@mui/material'
import React from 'react'
import DoctorPackages from './components/DoctorPackages'
import TopPatients from "./components/TopPatients"

const RightDasboardMain = () => {
  return (
    <Stack direction={"column"}>
      <TopPatients />
      <DoctorPackages />
    </Stack>
  )
}

export default RightDasboardMain