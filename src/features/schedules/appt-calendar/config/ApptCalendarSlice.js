import { createSlice } from '@reduxjs/toolkit';
import { toHoursAndMinutes, toSeconds } from 'src/constants/helper';

const spAllObj = {
  id: -1,
  speciality_name: 'All',
};

const subSpAllObj = {
  id: -1,
  name: 'All',
};

const fObj = {
  staff_id: null,
  sp_id: null,
  sub_sp_id: null,
  appt_date: null,
  patient_id: null,
  appt_status: 'All',
};

const ApptCalendarSlice = createSlice({
  name: 'apptCalendar',
  initialState: {
    aptLoading: false,
    calendarStaffList: [],
    calendarSpList: [],
    calendarSubSpList: [],
    calendarPatientList: [],
    CalendarApptListView: [],
    CalendarApptDayView: [],
    apptFilterObj: fObj,
    isShowApptFilter: true,
  },
  reducers: {
    handleAptFilterBody: (state, { payload }) => {
      if (payload.check === 'staff') {
        if (payload?.newValue) {
          state.apptFilterObj.staff_id = payload?.newValue;
        } else {
          state.apptFilterObj.staff_id = payload?.newValue;
          state.calendarSpList = [];
          state.calendarSubSpList = [];
        }
      } else if (payload.check === 'sp') {
        state.apptFilterObj.sp_id = payload?.newValue;
      } else if (payload.check === 'subSp') {
        state.apptFilterObj.sub_sp_id = payload?.newValue;
      } else if (payload.check === 'patient') {
        state.apptFilterObj.patient_id = payload?.newValue;
      } else if (payload.check === 'apptStatus') {
        state.apptFilterObj.appt_status = payload?.newValue;
      } else if (payload.check === 'apptDate') {
        state.apptFilterObj.appt_date = payload?.newValue;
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
        state.calendarSpList = [spAllObj, ...data?.data];
        state.calendarSubSpList = [subSpAllObj, ...data?.data[0]?.sub_specialities];

        state.apptFilterObj.sp_id = spAllObj?.id;
        state.apptFilterObj.sub_sp_id = subSpAllObj?.id;
      }
    },
    ['apptCalendar/CalendarPatient/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.calendarPatientList = data?.data;
      }
    },
    ['apptCalendar/CalendarApptsListView/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.CalendarApptListView = data?.data;
      }
    },
    ['apptCalendar/CalendarApptsDayView/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.CalendarApptDayView = data?.data;
      }
    },
  },
});

export const { handleAptFilterBody, handleApptFilterIcons } = ApptCalendarSlice.actions;

export default ApptCalendarSlice.reducer;
