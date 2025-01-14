import React from 'react';
import PropTypes from 'prop-types';
import { Box, List, ListItem, ListItemIcon, ListItemText, Typography } from '@mui/material';
import moment from 'moment';
import { fTimeString } from 'src/utils/formatTime';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import LocalPhoneOutlinedIcon from '@mui/icons-material/LocalPhoneOutlined';
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import AssignmentIndOutlinedIcon from '@mui/icons-material/AssignmentIndOutlined';
import BoltOutlinedIcon from '@mui/icons-material/BoltOutlined';
import BorderClearOutlinedIcon from '@mui/icons-material/BorderClearOutlined';
import ContactEmergencyOutlinedIcon from '@mui/icons-material/ContactEmergencyOutlined';
import WcOutlinedIcon from '@mui/icons-material/WcOutlined';
import PermContactCalendarOutlinedIcon from '@mui/icons-material/PermContactCalendarOutlined';
import SellOutlinedIcon from '@mui/icons-material/SellOutlined';
import { useSelector } from 'react-redux';

const AppointmentInformation = ({ event, showModal }) => {
  const { apptFilterObj } = useSelector((state) => state.ApptCalendarSlice);
  const selectedDocObj = apptFilterObj?.staff_id?.find((i) => i?.id === event?.resourceId);
  const pInfo = event?.patient_information;

  const pName = pInfo?.patient_mrn
    ? `${pInfo?.patient_mrn} - ${pInfo?.first_name || ''} ${pInfo?.middle_name || ''} ${pInfo?.family_name || ''}`
    : 'Not Available';
  const appointmentData = [
    {
      id: 0,
      icon: <AccountCircleOutlinedIcon />,
      title: pName,
    },
    {
      id: 1,
      icon: <ContactEmergencyOutlinedIcon />,
      title: pInfo?.iqama_id_no || 'Not Available',
    },
    {
      id: 2,
      icon: <WcOutlinedIcon />,
      title: pInfo?.gender || 'Not Available',
    },
    {
      id: 2,
      icon: <PermContactCalendarOutlinedIcon />,
      title: pInfo?.age || 'Not Available',
    },
    {
      id: 2,
      icon: <LocalPhoneOutlinedIcon />,
      title: pInfo?.phone || 'Not Available',
    },
    {
      id: 2,
      icon: <SellOutlinedIcon />,
      title: event?.bill_type || 'Not Available',
    },
    {
      id: 3,
      icon: <AccessTimeOutlinedIcon />,
      title: `${fTimeString(event?.start_time || '')} - ${fTimeString(event?.end_time || '')}`,
    },
    {
      id: 4,
      icon: <CalendarMonthOutlinedIcon />,
      title: event?.appointment_date ? moment(event?.appointment_date).format('DD-MM-YYYY') : 'Not Available',
    },
    {
      id: 5,
      icon: <AssignmentIndOutlinedIcon />,
      title: selectedDocObj?.name || 'Not Available',
    },
    {
      id: 6,
      icon: <BoltOutlinedIcon />,
      title: event?.appt_status_information?.name || 'Not Available',
    },
    {
      id: 7,
      icon: <BorderClearOutlinedIcon />,
      title: event?.service_type_information?.name || 'Not Available',
    },
  ];

  return (
    <Box
      sx={{
        position: 'fixed',
        top: 0,
        left: showModal ? 0 : '-360px',
        width: { sx: '100%', md: '300px' },
        height: '100vh',
        boxShadow: '0 4px 16px rgba(0, 0, 0, 0.2)',
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
        padding: (t) => t.spacing(2),
        transition: 'left 0.3s ease-in-out',
        backgroundColor: (t) => t.palette.primary.light,
        backgroundImage: "url('https://www.transparenttextures.com/patterns/absurdity.png')",
        zIndex: (theme) => theme.zIndex.drawer + 2,
        '.MuiSvgIcon-root': {
          width: '1rem',
          height: '1rem',
        },
      }}
    >
      <Typography
        variant="h3"
        gutterBottom
        sx={{
          fontSize: '1rem',
        }}
      >
        {`Appt - ${event?.appointment_information?.appointment_id || ''}`}
      </Typography>
      <List>
        {appointmentData.map((item) => (
          <ListItem key={item.id}>
            <ListItemIcon>{item.icon}</ListItemIcon>
            <ListItemText primary={<Typography variant="body1">{item.title}</Typography>} />
          </ListItem>
        ))}
      </List>
      <Typography
        variant="h3"
        gutterBottom
        sx={{
          fontSize: '1rem',
        }}
      >
        Comments
      </Typography>
      <ListItem>
        <ListItemText primary={<Typography variant="body1">{event?.comment || 'Not Available'}</Typography>} />
      </ListItem>
    </Box>
  );
};

AppointmentInformation.propTypes = {
  event: PropTypes.object.isRequired,
  showModal: PropTypes.bool.isRequired,
};

export default AppointmentInformation;
