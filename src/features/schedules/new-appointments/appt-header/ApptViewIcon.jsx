import { IconButton, Typography } from '@mui/material';
import React from 'react';
import ListIcon from '@mui/icons-material/List';
import CalendarViewMonthIcon from '@mui/icons-material/CalendarViewMonth';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { handleApptView } from '../config/ApptSlice';
import { HtmlTooltip } from 'src/services/shared/sharedStyle';
import { handleApptFilterIcons } from '../../appt-calendar/config/ApptCalendarSlice';
import { t } from 'i18next';

const ApptViewIcon = () => {
  const dispatch = useDispatch();
  const { isCalendarView } = useSelector((state) => state.ApptSlice);

  const handleView = (type) => {
    dispatch(handleApptView(!type));
    dispatch(
      handleApptFilterIcons({
        check: 'hideShow',
        value: true,
      })
    );
  };

  const iconStyle = {
    backgroundColor: (t) => t.palette.gray.lighter,
    // '.MuiSvgIcon-root': {
    //   color: (t) => t.palette.secondary.main,
    // },
  };
  return (
    <>
      {isCalendarView ? (
        <HtmlTooltip
          title={
            <Typography color="inherit" variant="caption">
              {t('view_calendar')}
            </Typography>
          }
        >
          <IconButton sx={iconStyle} onClick={() => handleView(true)}>
            <CalendarViewMonthIcon />
          </IconButton>
        </HtmlTooltip>
      ) : (
        <HtmlTooltip
          title={
            <Typography color="inherit" variant="caption">
              {t('view_list')}
            </Typography>
          }
        >
          <IconButton sx={iconStyle} onClick={() => handleView(false)}>
            <ListIcon />
          </IconButton>
        </HtmlTooltip>
      )}
    </>
  );
};

export default ApptViewIcon;
