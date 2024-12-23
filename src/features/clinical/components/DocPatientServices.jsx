import { Grid } from '@mui/material'
import React from 'react'
import SelectedPatientService from '../utils/patientServiceUtils/SelectedPatientService'
import SelectPatientService from '../utils/patientServiceUtils/SelectPatientService'

const DocPatientServices = () => {
  return (
    <Grid container spacing={2}>
      <Grid item xs={12} md={6}>
        <SelectPatientService />
      </Grid>
      <Grid item xs={12} md={6}>
        <SelectedPatientService />  
      </Grid>
    </Grid>
  )
}

export default DocPatientServices