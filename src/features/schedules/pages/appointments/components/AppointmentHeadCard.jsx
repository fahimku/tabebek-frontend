import React, { useState } from 'react';
import { Avatar, Typography } from '@mui/material';
import { Box } from '@mui/system';
import { AppoinCardWrapper, LeftWrapper } from '../../../styles';
import DropDown from '../../../../../components/ui/DropDown';
import { femaleDoc, maleDoc } from '../../../../../constants/images';

const AppointmentHeadCard = ({ staffProfile, aptCount }) => {
  const [show, setShow] = useState(false);

  return (
    <>
      <AppoinCardWrapper>
        <LeftWrapper>
          <Avatar src={staffProfile?.gender === '1' || staffProfile?.gender === 'Male' ? maleDoc : femaleDoc} />
          <Typography className="cardTitle">{staffProfile?.name}</Typography>
          {/* <Box
            className="cardSubTitle"
            sx={{
              marginLeft: "1rem",
              fontWeight: "bold",
            }}
          >
            <sub>{`${staffProfile?.appointment_count}`}</sub> 
          </Box> */}
        </LeftWrapper>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <sub className="cardSubTitle">{aptCount}</sub>
          {/* <sub className="cardSubTitle">{staffProfile}</sub> */}
          {/* <MoreVertIcon onClick={(event) => setShow(event.currentTarget)} /> */}
        </Box>
      </AppoinCardWrapper>
      {/* popup */}
      {show && <DropDown ddlist={docCardList} control={show} setcontrol={setShow} mtop="1.5rem" />}
    </>
  );
};

export default AppointmentHeadCard;

const docCardList = [
  {
    id: 1,
    title: 'profile',
    to: '/appointment',
  },
  {
    id: 2,
    title: 'schedule',
    to: '/bulk-appointment',
  },
  {
    id: 3,
    title: 'available slot',
    to: '/bulk-appointment',
  },
  {
    id: 4,
    title: 'black out',
    to: '/bulk-appointment',
  },
  {
    id: 5,
    title: 'stand by list',
    to: '/bulk-appointment',
  },
  {
    id: 6,
    title: 'permission',
    to: '/bulk-appointment',
  },
];
