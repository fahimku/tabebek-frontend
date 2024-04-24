import { createSlice, current } from '@reduxjs/toolkit';

const spAllObj = {
  id: -1,
  speciality_name: 'All',
};

const subSpAllObj = {
  id: -1,
  name: 'All',
  sub_specialities: [],
};

const fObj = {
  staff_id: null,
  sp_id: null,
  sub_sp_id: null,
  appt_date: new Date(),
  patient_id: null,
  appt_status: 'All',
};

const ApptCalendarSlice = createSlice({
  name: 'apptCalendar',
  initialState: {
    aptLoading: false,
    calendarStaffList: [],
    calendarSpList: [],
    SpListForPopUp: [],
    calendarSubSpList: [],
    calendarPatientList: [],
    CalendarApptList: [],
    selectedDay: new Date(),
    aptClinicList: [],
    viewType: 'day',
    apptFilterObj: fObj,
    isShowApptFilter: true,
    calSlotObj: null,
  },
  reducers: {
    handleApptCalDate: (state, { payload }) => {
      state.selectedDay = payload;
    },
    handleApptCalViewType: (state, { payload }) => {
      state.viewType = payload;
    },
    handleApptCalList: (state, { payload }) => {
      state.CalendarApptList = payload;
    },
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
        state.apptFilterObj.sub_sp_id = payload?.subSpValue;
      }
      // else if (payload.check === 'subSp') {
      //   state.apptFilterObj.sub_sp_id = payload?.newValue;
      // }
      else if (payload.check === 'patient') {
        state.apptFilterObj.patient_id = payload?.newValue;
      } else if (payload.check === 'apptStatus') {
        state.apptFilterObj.appt_status = payload?.newValue;
      } else if (payload.check === 'apptDate') {
        state.apptFilterObj.appt_date = new Date(payload?.newValue);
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
        state.SpListForPopUp = data?.data;
        state.calSlotObj = data?.slot_info;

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
        state.CalendarApptList = data?.data;
      }
    },
    ['apptCalendar/CalendarApptsDayView/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.CalendarApptList = data?.data;
      }
    },
  },
});

export const {
  handleApptCalDate,
  handleApptCalViewType,
  handleApptCalList,
  handleAptFilterBody,
  handleApptFilterIcons,
} = ApptCalendarSlice.actions;

export default ApptCalendarSlice.reducer;

// important need most important
// var newArr = data?.data?.map((i) => {
//   var pName = `${i?.patient_information?.first_name || ''} ${i?.patient_information?.middle_name || ''} ${i?.patient_information?.family_name || ''}`;

//   var dateArr = i?.appointment_date?.split('-')?.map(Number);
//   var timeArr = i?.start_time?.split(':')?.map(Number);
//   var dateTimeArr = dateArr.concat(timeArr);
//   var startDate = new Date(
//     dateTimeArr[0],
//     dateTimeArr[1] - 1,
//     dateTimeArr[2],
//     dateTimeArr[3],
//     dateTimeArr[4],
//     0
//   );

//   var timeArr = i?.end_time?.split(':')?.map(Number);
//   var newDateTArr = dateArr.concat(timeArr);
//   var endDate = new Date(newDateTArr[0], newDateTArr[1] - 1, newDateTArr[2], newDateTArr[3], newDateTArr[4], 0);
//   console.log({
//     title: pName,
//     start: startDate,
//     end: endDate,
//   });

//   return {
//     ...i,
//     title: pName,
//     start: startDate,
//     end: endDate,
//   };
// });
