import React, { useState } from 'react';
import { IconButton, Typography } from '@mui/material';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import { useDispatch } from 'react-redux';
import { handleApptFilterIcons } from '../../appt-calendar/config/ApptCalendarSlice';
import { useSelector } from 'react-redux';
import { HtmlTooltip } from 'src/services/shared/sharedStyle';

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
      <HtmlTooltip
        title={
          <Typography color="inherit" variant="caption">
            Filter
          </Typography>
        }
      >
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
      </HtmlTooltip>
      <HtmlTooltip
        title={
          <Typography color="inherit" variant="caption">
            Clear Filter
          </Typography>
        }
      >
        <IconButton onClick={() => handleReset()}>
          <FilterAltOffIcon />
        </IconButton>
      </HtmlTooltip>
    </>
  );
};

export default ApptFilterIcons;
