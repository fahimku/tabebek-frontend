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
import { HtmlTooltip } from 'src/services/shared/sharedStyle';
import GroupsIcon from '@mui/icons-material/Groups';
import PersonIcon from '@mui/icons-material/Person';
import Groups2Icon from '@mui/icons-material/Groups2';
import Person2Icon from '@mui/icons-material/Person2';
import { Flag, Language } from '@mui/icons-material';
import ClinicalNxtPrevAppt from './ClinicalNxtPrevAppt';

export default function ClinicalPInfoCard() {
  const navigate = useNavigate();
  const { SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);
  const dob = SingleAptClinicObj?.date_of_birth ? moment(SingleAptClinicObj?.date_of_birth).format('DD-MM-YYYY') : '';
  const prvApptObj = SingleAptClinicObj?.next_previous_appointment?.previous_appt || null;

  const nxtApptObj = SingleAptClinicObj?.next_previous_appointment?.next_appt || null;

  console.log(SingleAptClinicObj, "SingleAptClinicObj");



  return (
    <Box
      sx={{
        width: '100%',
        borderRadius: 2,
        boxShadow: 3,
        backgroundColor: 'white',
        display: 'flex',
        flexDirection: 'column',
        borderTop: `2px solid #007BFF`,
        // gap: 2,
        // textAlign: 'center',
        height: "100%"
      }}
    >
      {/* Avatar and Name */}
      {/* <Avatar
        src="https://via.placeholder.com/100"
        alt={SingleAptClinicObj?.name || '-'}
        sx={{ width: 80, height: 80, margin: '0 auto' }}
      /> */}
      <Box sx={{ padding: 2 }} >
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

        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Typography variant="body2" color="text.secondary">
            {`MRN - ${SingleAptClinicObj?.patient_mrn || '-'}`}
          </Typography>

          {SingleAptClinicObj?.country_name && <Typography variant="body2" color="text.secondary">

            <HtmlTooltip
              title={
                <Typography variant="caption" color="inherit">
                  {SingleAptClinicObj?.gender}
                </Typography>
              }
            >
              <Language />
            </HtmlTooltip>
            <Box sx={{ display: "inline-block", position: "relative", top: "-5px" }}>{SingleAptClinicObj?.country_name}</Box>
          </Typography>}
        </Box>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Typography variant="body2" color="text.secondary">
            {`Age - ${SingleAptClinicObj?.age || '-'} Years`}
          </Typography>


          {SingleAptClinicObj?.gender && <Typography variant="body2" color="text.secondary">

            <HtmlTooltip
              title={
                <Typography variant="caption" color="inherit">
                  {SingleAptClinicObj?.gender}
                </Typography>
              }
            >
              {SingleAptClinicObj?.class_relation_id ? (
                SingleAptClinicObj?.gender === 'Male' ? (
                  <GroupsIcon sx={{ ...genderIconStyle, color: '#49d364 !important' }} />
                ) : (
                  <Groups2Icon sx={{ ...genderIconStyle, color: '#f33cc7 !important' }} />
                )
              ) : SingleAptClinicObj?.gender === 'Male' ? (
                <PersonIcon sx={{ ...genderIconStyle, color: '#49d364 !important' }} />
              ) : (
                <Person2Icon sx={{ ...genderIconStyle, color: '#f33cc7 !important' }} />
              )}
            </HtmlTooltip>
            <Box sx={{ display: "inline-block", position: "relative", top: "-5px" }}>{SingleAptClinicObj?.gender}</Box>
          </Typography>}


        </Box>
      </Box>

      {/* Specialist and About Section */}
      {/* <Divider sx={{ my: 2 }} /> */}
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
      {/* <List>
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
        <ListItem>
          <ListItemIcon>
            <Language color="primary" />
          </ListItemIcon>
          <ListItemText primary={SingleAptClinicObj?.country_name || '-'} />
        </ListItem>
      </List> */}
      <Divider />
      <ClinicalNxtPrevAppt nxtApptObj={nxtApptObj} prvApptObj={prvApptObj} />
      {/* <Box mb={2} sx={{ textAlign: 'left !important' }}>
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
      </Box> */}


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

const genderIconStyle = {
  marginLeft: '.3rem',
  fontSize: '1.3rem',
};