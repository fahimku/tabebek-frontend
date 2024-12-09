import { IconButton, Typography } from '@mui/material';
import React from 'react';
import CachedIcon from '@mui/icons-material/Cached';
import { useDispatch } from 'react-redux';
import { HtmlTooltip } from 'src/services/shared/sharedStyle';
import { useSelector } from 'react-redux';
import { CalendarApptsDayView, CalendarApptsListView } from '../../appt-calendar/config/ApptCalendarApi';
import moment from 'moment';
import { t } from 'i18next';

const ApptRefreshIcon = () => {
  const dispatch = useDispatch();
  const { apptFilterObj, viewType, selectedDay } = useSelector((state) => state.ApptCalendarSlice);

  const handleRefresh = () => {
    console.log(apptFilterObj)
    var subSpValue = null;
    if (apptFilterObj?.sp_id?.id !== -1) {
      subSpValue =
        apptFilterObj?.sp_id?.sub_specialities?.length > 0 ? apptFilterObj?.sp_id?.sub_specialities[0]?.id : '';
    } else {
      subSpValue = '';
    }
    const body = {
      date: moment(selectedDay || new Date()).format('DD-MM-YYYY'),
      patient_id: apptFilterObj?.patient_id,
      appointment_status: apptFilterObj?.appt_status?.id === 'All' ? '' : apptFilterObj?.appt_status?.id,
      practitioner_id: apptFilterObj?.staff_id?.id || '',
      sub_speciality_id: subSpValue,
    };

    // toast.warn('Please select practitioner to view appointments.');
    if (!apptFilterObj?.staff_id?.id) return;
    if (viewType === 'agenda') {
      dispatch(CalendarApptsListView(body));
    } else if (viewType === 'day') {
      dispatch(CalendarApptsDayView(body));
    }
  };

  return (
    <>
      <HtmlTooltip
        title={
          <Typography color="inherit" variant="caption">
            {t('refresh')}
          </Typography>
        }
      >
        <IconButton sx={iconStyle} onClick={() => handleRefresh(true)}>
          <CachedIcon />
        </IconButton>
      </HtmlTooltip>
    </>
  );
};

export default ApptRefreshIcon;

const iconStyle = {
  backgroundColor: (t) => t.palette.grey[300],
  mx: '3px',
};
