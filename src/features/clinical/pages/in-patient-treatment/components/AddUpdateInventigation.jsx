import React from 'react';
import { Grid } from '@mui/material';
import SelectedPatientService from './utils/patientServiceUtils/SelectedPatientService';
import ServicesPackagesSideModal from './utils/patientServiceUtils/ServicesPackagesSideModal';

const AddUpdateInventigation = ({ setIsDraft }) => {
  return (
    <>
      <Grid container marginTop={2}>
        <Grid item xs={12} textAlign="right">
          <ServicesPackagesSideModal setIsDraft={setIsDraft} />
        </Grid>
        <Grid item xs={12}>
          <SelectedPatientService setIsDraft={setIsDraft} />
        </Grid>
      </Grid>
    </>
  );
};

export default AddUpdateInventigation;
