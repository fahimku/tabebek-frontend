import React from 'react';
import { Grid } from '@mui/material';
import SelectedPatientService from './utils/patientServiceUtils/SelectedPatientService';
import ServicesPackagesSideModal from './utils/patientServiceUtils/ServicesPackagesSideModal';
import { useSelector } from 'react-redux';

const AddUpdateInventigation = ({ setIsDraft }) => {
  const { SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);

  const disabledStatus = SingleAptClinicObj?.clinic_note_status === 'Finalize';
  return (
    <>
      <Grid container marginTop={2}>
        <Grid item xs={12} textAlign="right">
          {!disabledStatus && <ServicesPackagesSideModal setIsDraft={setIsDraft} />}
        </Grid>
        <Grid item xs={12}>
          <SelectedPatientService setIsDraft={setIsDraft} />
        </Grid>
      </Grid>
    </>
  );
};

export default AddUpdateInventigation;
