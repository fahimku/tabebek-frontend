import { createSlice } from '@reduxjs/toolkit';
import { toHoursAndMinutes, toSeconds } from 'src/constants/helper';

const fObj = {
  staff_id: null,
  sp_id: '',
  sub_sp_id: '',
  appt_date: null,
  patient_id: null,
  appt_status: '',
};

const ApptCalendarSlice = createSlice({
  name: 'apptCalendar',
  initialState: {
    aptLoading: false,
    calendarStaffList: [],
    calendarSpList: [],
    calendarSubSpList: [],
    calendarPatientList: [],
    apptFilterObj: fObj,
    isShowApptFilter: true,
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
    handleApptFilterIcons: (state, { payload }) => {
      if (payload.check === 'calendarRefresh') {
        state.apptFilterObj = fObj;
      } else if (payload.check === 'hideShow') {
        state.isShowApptFilter = payload?.value;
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

export const { handleAptFilterBody, handleApptFilterIcons } = ApptCalendarSlice.actions;

export default ApptCalendarSlice.reducer;
