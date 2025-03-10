import React from 'react';
import { styled } from '@mui/material/styles';
import { Box, Typography } from '@mui/material';
import EventIcon from '@mui/icons-material/Event'; // Calendar Icon
import { useSelector } from 'react-redux';

const SidebarItem = styled(Box)(({ theme, borderLClr, bgClr, clr, hoverBgClr }) => ({
  padding: '12px 16px',
  backgroundColor: bgClr, // Light blue background
  borderRadius: '5px',
  borderLeft: `4px solid ${borderLClr}`, // Left blue border
  color: clr, // Blue icon and text color
  cursor: 'pointer',
  marginBottom: '5px',
  '&:hover': {
    backgroundColor: hoverBgClr,
  },
}));

const IconWrapper = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginRight: '10px',
  '.MuiSvgIcon-root': {
    width: '30px',
    height: '30px',
  },
});

const AppointmentContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  fontSize: '14px',
  color: '#000',
}));

const StatusText = styled('span')({
  color: 'red',
  fontWeight: 'bold',
});

const NxtPrevAppts = () => {
  const { singleApptData } = useSelector((state) => state.AddUpdateApptSlice);
  const prvApptObj = singleApptData?.next_previous_appointment?.previous_appt || null;
  const nxtApptObj = singleApptData?.next_previous_appointment?.next_appt || null;
  return (
    <>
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
      <SidebarItem bgClr="#EAF3FF" borderLClr="#007BFF" clr="#007BFF" hoverBgClr="#D0E4FF">
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <IconWrapper>
            <EventIcon fontSize="small" />
          </IconWrapper>
          <Box>
            <Typography variant="body2" fontWeight="bold">
              Upcoming Appointment:
            </Typography>
            <AppointmentContainer>
              <Typography variant="body2">
                Appt - 847 with Rizwan Ullah at 04-03-2025 11:45 PM, <StatusText>Cancelled.</StatusText>
              </Typography>
            </AppointmentContainer>
          </Box>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <IconWrapper>
            <EventIcon fontSize="small" />
          </IconWrapper>
          <Box>
            <Typography variant="body2" fontWeight="bold">
              Upcoming Appointment:
            </Typography>
            <AppointmentContainer>
              <Typography variant="body2">
                Appt - 847 with Rizwan Ullah at 04-03-2025 11:45 PM, <StatusText>Cancelled.</StatusText>
              </Typography>
            </AppointmentContainer>
          </Box>
        </Box>
      </SidebarItem>
      {/* <SidebarItem bgClr="#FFF5E4" borderLClr="#FFA725" clr="#FFA725" hoverBgClr="#FFE7BF">
        <IconWrapper>
          <EventIcon fontSize="small" />
        </IconWrapper>
        <Box>
          <Typography variant="body2" fontWeight="bold">
            Previous Appointment:
          </Typography>
          <AppointmentContainer>
            <Typography variant="body2">
              Appt - 847 with Rizwan Ullah at 04-03-2025 11:45 PM, <StatusText>Cancelled.</StatusText>
            </Typography>
          </AppointmentContainer>
        </Box>
      </SidebarItem> */}
    </>
  );
};

export default NxtPrevAppts;
