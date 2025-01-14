import { Box, Divider, styled, Typography } from '@mui/material';
import React from 'react';

const StyledCard = styled(Box)(({ theme, showModal }) => ({
  position: 'fixed',
  top: 0,
  left: showModal ? 0 : '-360px',
  width: '280px',
  height: '100vh',
  boxShadow: '14px 0px 56px 0px rgba(201,201,201,1)',
  backgroundColor: theme.palette.background.paper,
  display: 'flex',
  flexDirection: 'column',
  gap: 2,
  padding: theme.spacing(2),
  transition: 'left 0.3s ease-in-out',
  zIndex: 9999999,
}));

const AppointmentInformation = ({ event, showModal }) => {
  const appointmentData = [
    {
      id: 0,
      title: 'Patient Name :',
      value: `${event?.patient_information?.patient_name}` || '-',
    },
    {
      id: 1,
      title: 'Patient MRN :',
      value: event?.patient_information?.patient_mrn || '-',
    },
    {
      id: 2,
      title: 'Patient Phone :',
      value: event?.patient_information?.phone || '-',
    },
    {
      id: 3,
      title: 'Appointment ID :',
      value: event?.appointment_information?.appointment_id || '-',
    },
    {
      id: 4,
      title: 'Appointment Date :',
      value: event?.appointment_date || '-',
    },
    {
      id: 5,
      title: 'Appointment Start Time :',
      value: event?.start_time || '-',
    },
    {
      id: 5,
      title: 'Appointment End Time :',
      value: event?.end_time || '-',
    },
    {
      id: 6,
      title: 'Doctor name :',
      value: event?.staff_id?.name || '-',
    },
    {
      id: 7,
      title: 'Appointment Status :',
      value: event?.appt_status_information?.name || '-',
    },
    {
      id: 8,
      title: 'Appointment Service Type :',
      value: event?.service_type_information?.name || '-',
    },
  ];
  return (
    <StyledCard showModal={showModal}>
      <Box>
        <Typography color="primary" variant="h2" sx={{ fontWeight: 'bolder' }}>
          Appointment Information
        </Typography>
      </Box>

      <Divider sx={{ bgcolor: (t) => t.palette.primary.main }} flexItem />
      {appointmentData?.map((item) => (
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }} key={item?.id}>
          <Typography variant="h6" color="secondary">
            {item?.title}
          </Typography>
          <Typography variant="subtitle1" color="black">
            {item?.value}
          </Typography>
        </Box>
      ))}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
        }}
      >
        <Typography
          variant="h6"
          color="secondary"
          sx={{
            whiteSpace: 'nowrap',
            marginRight: '8px',
          }}
        >
          Patient Notes:
        </Typography>
        <Typography
          variant="subtitle1"
          color="black"
          sx={{
            wordBreak: 'break-word',
          }}
        >
          {event?.comment || '-'}
        </Typography>
      </Box>
    </StyledCard>
  );
};

export default AppointmentInformation;
