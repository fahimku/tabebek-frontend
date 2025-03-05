import React from 'react';
import { Box, Typography, Avatar, Chip, Divider, List, ListItem, ListItemIcon, ListItemText } from '@mui/material';
import PhoneIcon from '@mui/icons-material/Phone';
import AccountBoxIcon from '@mui/icons-material/AccountBox';
import EmailIcon from '@mui/icons-material/Email';
import { useSelector } from 'react-redux';
import moment from 'moment';
import { useNavigate } from 'react-router-dom';
import { fTimeString } from 'src/utils/formatTime';
import { t } from 'i18next';

export default function ClinicalPInfoCard() {
  const navigate = useNavigate();
  const { SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);
  const dob = SingleAptClinicObj?.date_of_birth ? moment(SingleAptClinicObj?.date_of_birth).format('DD-MM-YYYY') : '';
  console.log({ SingleAptClinicObj });
  const prvApptObj = SingleAptClinicObj?.next_previous_appointment?.previous_appt || null;
  const nxtApptObj = SingleAptClinicObj?.next_previous_appointment?.next_appt || null;

  return (
    <Box
      sx={{
        width: '100%',
        borderRadius: 2,
        boxShadow: 3,
        backgroundColor: 'white',
        padding: 2,
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
        textAlign: 'center',
      }}
    >
      {/* Avatar and Name */}
      <Avatar
        src="https://via.placeholder.com/100"
        alt={SingleAptClinicObj?.name || '-'}
        sx={{ width: 80, height: 80, margin: '0 auto' }}
      />
      <Box
        className="styledLink"
        onClick={() => {
          navigate(`/patient/update/${SingleAptClinicObj?.id}`);
        }}
      >
        <Typography variant="h6" fontWeight="bold">
          {SingleAptClinicObj?.name || '-'}
        </Typography>
      </Box>

      <Typography variant="body2" color="text.secondary">
        {`MRN - ${SingleAptClinicObj?.patient_mrn || '-'}`}
      </Typography>

      {/* Specialist and About Section */}
      <Divider sx={{ my: 2 }} />
      {/* <Typography variant="subtitle2" fontWeight="bold">
        Specialist
      </Typography>
      <Typography variant="body2" color="text.secondary">
        Routine Check-Ups
      </Typography>
      <Typography variant="subtitle2" fontWeight="bold" sx={{ mt: 2 }}>
        About
      </Typography>
      <Typography variant="body2" color="text.secondary">
        Dr. Petra Winsburry is a seasoned general medicine practitioner with over 15 years of experience in providing
        comprehensive healthcare services. He is dedicated to ensuring the well-being of his patients through routine
        check-ups and preventive care.
      </Typography> */}

      {/* Contact Information */}
      <List dense>
        <ListItem>
          <ListItemIcon>
            <PhoneIcon color="primary" />
          </ListItemIcon>
          <ListItemText primary={SingleAptClinicObj?.phone || '-'} />
        </ListItem>
        <ListItem>
          <ListItemIcon>
            <AccountBoxIcon color="primary" />
          </ListItemIcon>
          <ListItemText primary={SingleAptClinicObj?.iqama_id_no || '-'} />
        </ListItem>
        <ListItem>
          <ListItemIcon>
            <EmailIcon color="primary" />
          </ListItemIcon>
          <ListItemText primary={SingleAptClinicObj?.email || '-'} />
        </ListItem>
      </List>
      <Divider sx={{ my: 2 }} />
      <Box mb={2} sx={{ textAlign: 'left !important' }}>
        {nxtApptObj && (
          <Box sx={prvNxtApptStyle}>
            <Typography className="txt1Style">{t('Upcomoing Appointment')}:</Typography>
            <Typography
              className="txt2Style"
              //  onClick={() => handleViewNxtAppt()}
            >
              {`Appt - ${nxtApptObj?.appointment_id || ''} with ${nxtApptObj?.staff_information?.name || ''} at ${nxtApptObj?.appointment_date ? moment(nxtApptObj?.appointment_date).format('DD-MM-YYYY') : ''} ${fTimeString(nxtApptObj?.start_time)}, `}
              <span style={{ color: nxtApptObj?.appt_status_information?.colour || 'black', fontWeight: '500' }}>
                {nxtApptObj?.appt_status_information?.name || ''}
              </span>
              {`.`}
            </Typography>
          </Box>
        )}
        {prvApptObj && (
          <Box sx={prvNxtApptStyle}>
            <Typography className="txt1Style">{t('Previous Appointment')}:</Typography>
            <Typography
              className="txt2Style"
              //  onClick={() => handleViewPrvAppt()}
            >
              {`Appt - ${prvApptObj?.appointment_id || ''} with ${prvApptObj?.staff_information?.name || ''} at ${prvApptObj?.appointment_date ? moment(prvApptObj?.appointment_date).format('DD-MM-YYYY') : ''} ${fTimeString(prvApptObj?.start_time)}, `}
              <span style={{ color: prvApptObj?.appt_status_information?.colour || 'black', fontWeight: '500' }}>
                {prvApptObj?.appt_status_information?.name || ''}
              </span>
              {`.`}
            </Typography>
          </Box>
        )}
      </Box>

      {/* Work Experience */}
      {/* <Divider sx={{ my: 2 }} />
      <Typography variant="subtitle2" fontWeight="bold">
        Work Experience
      </Typography>
      <List dense>
        <ListItem>
          <ListItemText primary="General Practitioner" secondary="VitalHealth Hospital • Full Time • 2010-Present" />
        </ListItem>
        <ListItem>
          <ListItemText primary="Resident Doctor" secondary="Al Manar Hospital • Full Time • 2005-2010" />
        </ListItem>
      </List> */}
    </Box>
  );
}

export const prvNxtApptStyle = {
  width: 'fit-content',
  '.txt1Style': {
    fontSize: '13px',
    fontWeight: '500',
  },
  '.txt2Style': {
    fontSize: '12px',
    color: '#000',
    textDecoration: 'none',
    cursor: 'pointer',
    '&:hover': {
      color: ' #fe506a !important',
      // fontWeight: '500',
      cursor: 'pointer',
    },
  },
};
