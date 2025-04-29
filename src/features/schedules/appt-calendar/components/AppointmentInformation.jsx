import React from 'react';
import PropTypes from 'prop-types';
import { Box, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Typography } from '@mui/material';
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
import { ageCalculator } from 'src/constants/helper';

const AppointmentInformation = ({ event, showModal }) => {
  const { apptFilterObj } = useSelector((state) => state.ApptCalendarSlice);
  const selectedDocObj = apptFilterObj?.staff_id?.find((i) => i?.id === event?.resourceId);
  const pInfo = event?.patient_information;
  // console.log({ event });

  const pName = pInfo?.patient_mrn
    ? `${pInfo?.patient_mrn} - ${pInfo?.first_name || ''} ${pInfo?.middle_name || ''} ${pInfo?.family_name || ''}`
    : 'Not Available';

  const { age, ageInHijri } = ageCalculator(pInfo?.date_of_birth || '');

  const appointmentData = [
    {
      id: 0,
      icon: <AccountCircleOutlinedIcon />,
      iconText: 'Name',
      title: pName,
    },
    {
      id: 1,
      icon: <ContactEmergencyOutlinedIcon />,
      iconText: 'ID Or Iqama',
      title: pInfo?.iqama_id_no || 'Not Available',
    },
    {
      id: 2,
      icon: <WcOutlinedIcon />,
      iconText: 'Gender',
      title: pInfo?.gender || 'Not Available',
    },
    {
      id: 3,
      icon: <PermContactCalendarOutlinedIcon />,
      iconText: 'Age',
      title: `${age?.years || 0} year, ${age?.months || 0} month, ${age?.days || 0} days. ` || 'Not Available',
    },
    {
      id: 4,
      icon: <LocalPhoneOutlinedIcon />,
      iconText: 'Phone',
      title: pInfo?.phone || 'Not Available',
    },
    {
      id: 5,
      icon: <SellOutlinedIcon />,
      iconText: 'Bill Type',
      title: event?.bill_type || 'Not Available',
    },
    {
      id: 6,
      icon: <AccessTimeOutlinedIcon />,
      iconText: 'Appt. Time',
      title: `${fTimeString(event?.start_time || '')} - ${fTimeString(event?.end_time || '')}`,
    },
    {
      id: 7,
      icon: <CalendarMonthOutlinedIcon />,
      iconText: 'Appt. Date',
      title: event?.appointment_date ? moment(event?.appointment_date).format('DD-MM-YYYY') : 'Not Available',
    },
    {
      id: 8,
      icon: <AssignmentIndOutlinedIcon />,
      iconText: 'Practitioner',
      title: selectedDocObj?.name || 'Not Available',
    },
    {
      id: 9,
      icon: <BoltOutlinedIcon />,
      iconText: 'Appt. Status',
      title: event?.appt_status_information?.name || 'Not Available',
    },
    {
      id: 10,
      icon: <BorderClearOutlinedIcon />,
      iconText: 'Service Type',
      title: event?.service_type_information?.name || 'Not Available',
    },
  ];

  return (
    <Box
      sx={{
        position: 'fixed',
        top: 0,
        left: showModal ? 0 : '-100%',
        transform: showModal ? 'translateX(0)' : 'translateX(-100%)',
        width: { xs: '100%', md: '350px' },
        height: '100vh',
        boxShadow: '0 4px 16px rgba(0, 0, 0, 0.2)',
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
        padding: (theme) => theme.spacing(2),
        transition: 'transform 0.5s ease',
        backgroundColor: '#fff',
        color: '#000 !important',
        fontSize: '14px !important',
        // backgroundColor: (theme) => theme.palette.primary.light,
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
        {`Appt - ${event?.appointment_id || ''}`}
      </Typography>
      <List>
        {appointmentData.map((item) => (
          <ListItem key={item?.id}>
            {/* <ListItemButton>
              <HtmlTooltip title="You don't have permission to view the full email">
                <ListItemIcon>{item?.icon}</ListItemIcon>
              </HtmlTooltip>
            </ListItemButton> */}
            <ListItemText
              primary={
                <Typography variant="body1" fontWeight="bold" textAlign="left">
                  {`${item?.iconText}:`}
                </Typography>
              }
            />
            <ListItemText
              primary={
                <Typography variant="body1" textAlign="right">
                  {item?.title}
                </Typography>
              }
            />
          </ListItem>
        ))}
      </List>
      <Typography
        variant="h3"
        gutterBottom
        sx={{
          fontSize: '1.3rem',
        }}
      >
        Notes
      </Typography>
      <ListItem
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-start',
          textAlign: 'left',
          alignItems: 'flex-start',
        }}
      >
        {event?.notes?.length > 0 ? (
          event?.notes?.map((item) => (
            <ListItemText
              primary={
                <>
                  <Typography variant="h3">{item?.note || 'Not Available'}</Typography>
                  <br />
                </>
              }
            />
          ))
        ) : (
          <Typography variant="h6">{'No Notes'}</Typography>
        )}
      </ListItem>
    </Box>
  );
};

AppointmentInformation.propTypes = {
  event: PropTypes.object.isRequired,
  showModal: PropTypes.bool.isRequired,
};

export default AppointmentInformation;
