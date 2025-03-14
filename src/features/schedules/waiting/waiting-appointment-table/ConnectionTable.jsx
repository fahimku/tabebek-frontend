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
    marginTop: '10rem',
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

const ConnectionTable = ({ connection }) => {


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
            {connection && (
                <SidebarItem bgClr="#EAF3FF" borderLClr="#007BFF">
                    {connection && (
                        <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
                            <IconWrapper clr="#007BFF">
                                <EventIcon fontSize="small" />
                            </IconWrapper>
                            <Box>
                                <Typography variant="body2" fontWeight="bold" color="#007BFF">
                                    Connection Appointment:
                                </Typography>
                                <AppointmentContainer>
                                    <Typography variant="body2">
                                        {`Appt - ${connection?.appointment_id || ''} with ${connection?.staff_information?.name || ''} at ${connection?.appointment_date ? moment(connection?.appointment_date).format('DD-MM-YYYY') : ''} ${fTimeString(connection?.start_time)}, `}
                                        <span style={{ color: connection?.appt_status_information?.colour || 'black', fontWeight: '500' }}>
                                            {connection?.appt_status_information?.name || ''}
                                        </span>
                                        {`.`}
                                    </Typography>
                                </AppointmentContainer>
                            </Box>
                        </Box>
                    )}
                </SidebarItem>

            )}
        </>
    );
};

export default ConnectionTable;
