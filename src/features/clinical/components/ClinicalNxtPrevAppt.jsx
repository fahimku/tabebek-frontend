import React from 'react';
import { styled } from '@mui/material/styles';
import { Box, Typography } from '@mui/material';
import EventIcon from '@mui/icons-material/Event'; // Calendar Icon
import { useSelector } from 'react-redux';
import moment from 'moment';
import { fTimeString } from 'src/utils/formatTime';

const SidebarItem = styled(Box)(({ theme, borderLClr, bgClr }) => ({
    padding: '12px 16px',
    backgroundColor: bgClr, // Light blue background
    borderRadius: '5px',
    borderLeft: `4px solid ${borderLClr}`, // Left blue border
    color: borderLClr, // Blue icon and text color
    cursor: 'pointer',
    marginTop: '0rem',
    marginBottom: '5px',
    //   '&:hover': {
    //     backgroundColor: hoverBgClr,
    //   },
}));

const IconWrapper = styled(Box)(({ theme, clr }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: '10px',
    '.MuiSvgIcon-root': {
        color: clr,
        width: '20px',
        height: '25px',
    },
}));

const AppointmentContainer = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    fontSize: '14px',
    color: '#000',
}));

const ClinicalNxtPrevAppt = ({ nxtApptObj, prvApptObj }) => {

    // const handleViewPrvAppt = () => {
    //   dispatch(setApptModal(true));
    //   dispatch(
    //     handleCalSlot({
    //       check: 'event',
    //       sObj: prvApptObj,
    //     })
    //   );
    //   updateApptApi(prvApptObj?.id);
    // };

    // const handleViewNxtAppt = () => {
    //   dispatch(setApptModal(true));
    //   dispatch(
    //     handleCalSlot({
    //       check: 'event',
    //       sObj: nxtApptObj,
    //     })
    //   );
    //   updateApptApi(prvApptObj?.id);
    // };
    return (
        <>
            {nxtApptObj || prvApptObj ? (
                <SidebarItem bgClr="#EAF3FF" borderLClr="#007BFF">
                    {nxtApptObj && (
                        <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
                            <IconWrapper clr="#007BFF">
                                <EventIcon fontSize="small" />
                            </IconWrapper>
                            <Box>
                                <Typography variant="body2" fontWeight="bold" color="#007BFF">
                                    Upcoming Appointment:
                                </Typography>
                                <AppointmentContainer>
                                    <Typography variant="body2">
                                        {`Appt - ${nxtApptObj?.appointment_id || ''} with ${nxtApptObj?.staff_information?.name || ''} at ${nxtApptObj?.appointment_date ? moment(nxtApptObj?.appointment_date).format('DD-MM-YYYY') : ''} ${fTimeString(nxtApptObj?.start_time)}, `}
                                        <span style={{ color: nxtApptObj?.appt_status_information?.colour || 'black', fontWeight: '500' }}>
                                            {nxtApptObj?.appt_status_information?.name || ''}
                                        </span>
                                        {`.`}
                                    </Typography>
                                </AppointmentContainer>
                            </Box>
                        </Box>
                    )}
                    {prvApptObj && (
                        <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
                            <IconWrapper clr="#FFA725">
                                <EventIcon fontSize="small" />
                            </IconWrapper>
                            <Box>
                                <Typography variant="body2" fontWeight="bold" color="#FFA725">
                                    Previous Appointment:
                                </Typography>
                                <AppointmentContainer>
                                    <Typography variant="body2">
                                        {`Appt - ${prvApptObj?.appointment_id || ''} with ${prvApptObj?.staff_information?.name || ''} at ${prvApptObj?.appointment_date ? moment(prvApptObj?.appointment_date).format('DD-MM-YYYY') : ''} ${fTimeString(prvApptObj?.start_time)}, `}
                                        <span style={{ color: prvApptObj?.appt_status_information?.colour || 'black', fontWeight: '500' }}>
                                            {prvApptObj?.appt_status_information?.name || ''}
                                        </span>
                                        {`.`}
                                    </Typography>
                                </AppointmentContainer>
                            </Box>
                        </Box>
                    )}
                </SidebarItem>
            ) : (
                ''
            )}
        </>
    );
};

export default ClinicalNxtPrevAppt;
