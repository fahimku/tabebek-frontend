import React, { useState } from 'react';
import { Drawer, Box, Typography, Card, CardContent, List, ListItem, ListItemText } from '@mui/material';
import { styled } from '@mui/system';

const appointmentsData = {
  patientName: 'John Doe',
  appointments: [
    { id: 1, time: '10:00 AM', description: 'Dental Checkup' },
    { id: 2, time: '12:00 PM', description: 'Follow-up Consultation' },
    { id: 3, time: '3:00 PM', description: 'Routine Health Check' },
  ],
};

const StyledCard = styled(Card)(({ theme }) => ({
  margin: '10px',
  cursor: 'pointer',
  '&:hover': {
    transform: 'scale(1.05)',
    boxShadow: theme.shadows[4],
  },
  transition: 'transform 0.2s ease, box-shadow 0.2s ease',
}));

const ApptInfo = ({ event, showModal, setShowModal }) => {
  return (
    <div>

      {/* Sidebar */}
      <Drawer
        anchor="left"
        open={showModal}
        onClose={() => setShowModal(false)}
        variant="temporary"
        PaperProps={{
          sx: { width: 300, backgroundColor: '#f5f5f5', p: 2 },
        }}
      >
        <Box>
          <Typography variant="h6" gutterBottom>
            {appointmentsData.patientName}
          </Typography>
          <Typography variant="subtitle1" gutterBottom>
            Appointments:
          </Typography>
          <List>
            {appointmentsData.appointments.map((appointment) => (
              <ListItem key={appointment.id}>
                <ListItemText primary={appointment.time} secondary={appointment.description} />
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </div>
  );
};

export default ApptInfo;
