import React from 'react';
import PatientApptActivityLogs from './PatientApptActivityLogs';
import { Box } from '@mui/material';

const PatientApptInfo = ({ selectedItem }) => {
  return (
    <Box
      sx={{
        paddingTop: '1rem',
        paddingBottom: '1rem',
        backgroundColor: 'rgb(244, 246, 248)',
      }}
    >
      <PatientApptActivityLogs selectedItem={selectedItem} />
    </Box>
  );
};

export default PatientApptInfo;
