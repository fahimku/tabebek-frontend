import React, { useState } from 'react';
import { IconButton } from '@mui/material';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import { useDispatch } from 'react-redux';
import { handleApptFilterIcons } from '../../appt-calendar/config/ApptCalendarSlice';
import { useSelector } from 'react-redux';

const ApptFilterIcons = () => {
  const dispatch = useDispatch();
  const { isShowApptFilter } = useSelector((state) => state.ApptCalendarSlice);

  const handleReset = () => {
    dispatch(
      handleApptFilterIcons({
        check: 'calendarRefresh',
      })
    );
  };
  return (
    <>
      <IconButton
        sx={{
          backgroundColor: (t) => (isShowApptFilter ? t.palette.gray.lighter : ''),
          color: (t) => (isShowApptFilter ? t.palette.secondary.main : ''),
        }}
        onClick={() =>
          dispatch(
            handleApptFilterIcons({
              check: 'hideShow',
              value: !isShowApptFilter,
            })
          )
        }
      >
        <FilterAltIcon />
      </IconButton>
      <IconButton onClick={() => handleReset()}>
        <FilterAltOffIcon />
      </IconButton>
    </>
  );
};

export default ApptFilterIcons;
