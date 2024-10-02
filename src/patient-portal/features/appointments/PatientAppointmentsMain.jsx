import PatientAppointmentList from './PatientAppointmentList';
import { Box } from '@mui/material';
import { boxWrapper } from 'src/services/shared/sharedStyle';

const PatientAppointmentsMain = () => {
  return (
    <Box sx={boxWrapper}>
      <PatientAppointmentList />
    </Box>
  );
};

export default PatientAppointmentsMain;
