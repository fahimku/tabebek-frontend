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
    console.log(apptFilterObj);
    const body = {
      date: moment(selectedDay || new Date()).format('DD-MM-YYYY'),
      patient_id: apptFilterObj?.patient_id,
      appointment_status: apptFilterObj?.appt_status?.id === 999 ? '' : apptFilterObj?.appt_status?.id,
      practitioner_id: apptFilterObj?.staff_id?.map((i) => i?.id) || [],
      sub_speciality_id: apptFilterObj?.sub_sp_id === -1 ? '' : apptFilterObj?.sub_sp_id,
    };

    //
    if (!apptFilterObj?.staff_id?.length === 0) return toast.warn('Please select practitioner to view appointments.');
    else if (viewType === 'agenda') {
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
        <IconButton sx={iconStyle} onClick={() => handleRefresh(true)} disabled={apptFilterObj?.staff_id?.length === 0}>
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
