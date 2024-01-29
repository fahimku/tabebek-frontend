import { Box, IconButton, Typography } from '@mui/material';
import React, { useState } from 'react';
import { PatientCardWrapper, PatientCardLeftSide } from '../../../styles';
import { useDispatch, useSelector } from 'react-redux';
import { cancelStamp } from '../../../../../constants/images';
import { toast } from 'react-toastify';
import { checkAptColor } from './AppointmentPatientCard';
import AddUpdateClassAppointment from 'src/features/schedules/class-appointments/add-update-class-appointment';
import { handleCleanData } from '../../appointment-classes/config/ApptClassSlice';
import { handleClsObj } from 'src/features/schedules/class-appointments/config/ClassApptSlice';
import GroupsIcon from '@mui/icons-material/Groups';
import Groups2Icon from '@mui/icons-material/Groups2';

const AppointmentClassCard = ({ classInfo, top, left, width }) => {
  const dispatch = useDispatch();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { appointment } = roleHasPermissionList;

  const [openClassAppt, setOpenClassAppt] = useState(false);

  const handleClassCard = () => {
    dispatch(handleCleanData());
    dispatch(handleClsObj());
    setOpenClassAppt(true);
  };

  const handleClassApt = () => {
    if (!appointment?.edit) toast.warn("You don't have Edit access.");
    else handleClassCard();
  };

  return (
    <>
      <PatientCardWrapper
        onClick={() => handleClassApt()}
        key={classInfo?.id}
        id={classInfo?.id}
        status={checkAptColor(classInfo?.appointment_status)}
        duration={(parseFloat(classInfo?.duration) + 1) * 2}
        top={top}
        left={left}
        width={width}
        bgColor={classInfo?.gender === 'Male' ? '#c6ffd1 !important' : '#ffc3f1 !important'}
      >
        {classInfo?.appointment_status === 'Cancelled' && (
          <img
            src={cancelStamp}
            alt="cancelStamp"
            style={{
              width: '4rem',
              height: '4rem',
              position: 'absolute',
              top: '0',
              left: '45%',
            }}
          />
        )}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          {classInfo?.gender === 'Male' ? (
            <GroupsIcon
              sx={{
                marginRight: '.5rem',
                fontSize: '1.3rem',
                color: '#49d364 !important',
              }}
            />
          ) : (
            <Groups2Icon
              sx={{
                marginRight: '.5rem',
                fontSize: '1.3rem',
                color: '#f33cc7 !important',
              }}
            />
          )}
          {`${classInfo?.name || ''} ${classInfo?.other_name || ''}`}

          {classInfo?.session_count || ''}
        </Box>
        <Typography className="cardTitle">
          <span
            style={{
              fontSize: '12px',
            }}
          >
            {` ${classInfo?.bulk_count}`}
          </span>
        </Typography>

        <PatientCardLeftSide></PatientCardLeftSide>
      </PatientCardWrapper>
      {openClassAppt && (
        <AddUpdateClassAppointment open={openClassAppt} close={() => setOpenClassAppt(false)} id={classInfo?.id} />
      )}
    </>
  );
};

export default AppointmentClassCard;
