import { Box } from '@mui/material';
import React from 'react';
import ApptCalendarFilters from './ApptCalendarFilters';
import { useSelector } from 'react-redux';
import ApptDndCalendar from './ApptDndCalendar';
import { t } from 'i18next';

const ApptCalendarLayout = () => {
  const { isShowApptFilter, apptFilterObj } = useSelector((state) => state.ApptCalendarSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { appointment_information } = roleHasPermissionList;

  return (
    <>
      <Box sx={apptWrapper}>
        {isShowApptFilter && <ApptCalendarFilters />}
        {apptFilterObj?.staff_id?.length > 0 ? (
          <ApptDndCalendar />
        ) : (
          <>
            <Box className="spanStyle">{t('please_select_practitioner_to_view_appointments')}</Box>
            <Box className="vectorStyle">
              <img src="/assets/calendar_vector.png" />
            </Box>
          </>
        )}
      </Box>
    </>
  );
};

export default ApptCalendarLayout;

const apptWrapper = {
  boxShadow: '0px 1px 2px rgba(25, 39, 52, .05), 0px 0px 4px rgba(25, 39, 52, .1)',
  borderRadius: '10px',
  padding: '13px',
  backgroundColor: '#fff',
  marginTop: '5px',
  '.spanStyle': {
    marginTop: '1rem',
  },
  '.vectorStyle': {
    width: '50rem',
    margin: '8% auto',
    height: '45h',
    img: {
      width: '36rem',
      height: '31rem',
    },
  },
};
