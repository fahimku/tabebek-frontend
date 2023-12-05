import { Grid } from '@mui/material'
import React from 'react'
import SelectDisease from '../utils/diseasesUtils/SelectDisease'
import SelectedDisease from '../utils/diseasesUtils/SelectedDisease'

const Diseases = () => {
  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <SelectDisease />
        </Grid>
        <Grid item xs={12} md={6}>
          <SelectedDisease />
        </Grid>
      </Grid>
    </>
  )
}

export default Diseases