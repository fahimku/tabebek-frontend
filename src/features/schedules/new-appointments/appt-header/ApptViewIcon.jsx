import { IconButton } from '@mui/material';
import React from 'react';
import ListIcon from '@mui/icons-material/List';
import CalendarViewMonthIcon from '@mui/icons-material/CalendarViewMonth';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { handleApptView } from '../config/ApptSlice';

const ApptViewIcon = () => {
  const dispatch = useDispatch();
  const { isCalendarView } = useSelector((state) => state.ApptSlice);

  const handleView = (type) => {
    dispatch(handleApptView(!type));
  };

  const iconStyle = {
    backgroundColor: (t) => t.palette.gray.lighter,
    '.MuiSvgIcon-root': {
      color: (t) => t.palette.secondary.main,
    },
  };
  return (
    <>
      {isCalendarView ? (
        <IconButton sx={iconStyle} onClick={() => handleView(true)}>
          <CalendarViewMonthIcon />
        </IconButton>
      ) : (
        <IconButton sx={iconStyle} onClick={() => handleView(false)}>
          <ListIcon />
        </IconButton>
      )}
    </>
  );
};

export default ApptViewIcon;
