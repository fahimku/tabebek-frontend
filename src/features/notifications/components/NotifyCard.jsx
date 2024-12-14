import React from 'react';
import { Box, IconButton, Typography } from '@mui/material';
import VideocamIcon from '@mui/icons-material/Videocam';
import styled from '@emotion/styled';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import { Person, Settings } from '@mui/icons-material';

const NotifyCard = ({ item }) => {

  const dynamicIcon = (type) => {
    if (type === 'Appointment') {
      return <CalendarMonthIcon />;
    } else if (type === "User Setting") {
      return <Person />
    } else {
      return <Settings />
    }
  };
  return (
    <NCardStyle isRead={item?.read_status}>
      <Box className="left">
        <IconButton disableRipple className="dIcon">
          {dynamicIcon(item?.section)}
        </IconButton>
        <Box className="dText">
          <Typography component="p" fontWeight={500}>
            {item?.section || ''}
          </Typography>
          <Typography component="p" fontSize={12} color="#808080">
            {item?.message || ''}
          </Typography>
        </Box>
        {/* <Box className="left"></Box> */}
      </Box>
    </NCardStyle>
  );
};

export default NotifyCard;

const NCardStyle = styled(Box)(({ isRead, theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '10px',
  margin: '1rem 0',
  borderRadius: '5px',
  backgroundColor: isRead ? theme.palette.common.white : theme.palette.primary.lighter,
  border: isRead ? `1px solid ${theme.palette.grey[300]}` : 'none',
  cursor: 'pointer',
  '.left': {
    display: 'flex',
    justifyContent: 'flex-start',
    alignItems: 'center',
    '.dIcon': {
      //   backgroundColor: '#dfffd3',
      backgroundColor: theme.palette.primary.light,
      color: theme.palette.common.white,
      //   color: '#00c459',
      borderRadius: '5px',
    },
    '.dText': {
      marginLeft: '20px',
    },
  },
}));
