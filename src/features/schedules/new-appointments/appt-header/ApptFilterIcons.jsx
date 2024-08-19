import React, { useState } from 'react';
import { IconButton, Typography } from '@mui/material';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import { useDispatch } from 'react-redux';
import { handleApptFilterIcons } from '../../appt-calendar/config/ApptCalendarSlice';
import { useSelector } from 'react-redux';
import { HtmlTooltip } from 'src/services/shared/sharedStyle';
import { handleSearchApptFilters } from '../../pages/appointments/config/AppointmentSlice';
import { t } from 'i18next';

const ApptFilterIcons = () => {
  const dispatch = useDispatch();
  const { isCalendarView } = useSelector((state) => state.ApptSlice);
  const { isShowApptFilter } = useSelector((state) => state.ApptCalendarSlice);

  const handleHideShow = () => {
    dispatch(
      handleApptFilterIcons({
        check: 'hideShow',
        value: !isShowApptFilter,
      })
    );
  };

  const handleReset = () => {
    if (!isCalendarView) {
      dispatch(
        handleApptFilterIcons({
          check: 'calendarRefresh',
        })
      );
    } else {
      dispatch(
        handleApptFilterIcons({
          check: 'apptListRefresh',
          value: true,
        })
      );
    }
  };
  return (
    <>
      <HtmlTooltip
        title={
          <Typography color="inherit" variant="caption">
            {t('filter')}
          </Typography>
        }
      >
        <IconButton
          sx={{
            backgroundColor: (t) => (isShowApptFilter ? t.palette.gray.lighter : ''),
            color: (t) => (isShowApptFilter ? t.palette.secondary.main : ''),
          }}
          onClick={() => handleHideShow()}
        >
          <FilterAltIcon />
        </IconButton>
      </HtmlTooltip>
      <HtmlTooltip
        title={
          <Typography color="inherit" variant="caption">
            {t('clear_filter')}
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
