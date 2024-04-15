import { createSlice } from '@reduxjs/toolkit';
import { toHoursAndMinutes, toSeconds } from 'src/constants/helper';

const ApptCalendarSlice = createSlice({
  name: 'apptCalendar',
  initialState: {
    aptLoading: false,
    calendarStaffList: [],
    calendarSpList: [],
    calendarSubSpList: [],
    calendarPatientList: [],
    apptFilterObj: {
      staff_id: null,
      sp_id: '',
      sub_sp_id: '',
      appt_date: null,
      patient_id: null,
      appt_status: '',
    },
  },
  reducers: {
    handleAptFilterBody: (state, { payload }) => {
      if (payload.check === 'staff') {
        state.apptFilterObj.staff_id = payload?.newValue;
      } else if (payload.check === 'sp') {
        state.apptFilterObj.sp_id = payload?.newValue;
      } else if (payload.check === 'subSp') {
        state.apptFilterObj.sub_sp_id = payload?.newValue;
      } else if (payload.check === 'patient') {
        state.apptFilterObj.patient_id = payload?.newValue;
      } else if (payload.check === 'apptStatus') {
        state.apptFilterObj.appt_status = payload?.newValue;
      }
    },
  },
  extraReducers: {
    ['apptCalendar/CalendarStaff/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.calendarStaffList = data?.data;
      }
    },
    ['apptCalendar/CalendarSpStaff/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.calendarSpList = data?.data;
        state.calendarSubSpList = data?.data[0]?.sub_specialities;

        state.apptFilterObj.sp_id = data?.data[0];
        state.apptFilterObj.sub_sp_id = data?.data[0]?.sub_specialities[0];
      }
    },
    ['apptCalendar/CalendarPatient/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.calendarPatientList = data?.data;
      }
    },
  },
});

export const { handleAptFilterBody } = ApptCalendarSlice.actions;

export default ApptCalendarSlice.reducer;
