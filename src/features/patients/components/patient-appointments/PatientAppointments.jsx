import React from 'react';
import PatientAppointmentList from './PatientAppointmentList';
import { Box } from '@mui/material';
import { pWrapper } from '../AddUpdatePatient';

const PatientAppointments = () => {
  return (
    <>
      <Box sx={pWrapper}>
        <PatientAppointmentList />
      </Box>
    </>
  );
};

export default PatientAppointments;
