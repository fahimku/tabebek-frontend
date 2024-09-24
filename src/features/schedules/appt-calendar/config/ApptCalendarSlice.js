import { createSlice, current } from '@reduxjs/toolkit';
import moment from 'moment';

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
  appt_status: 999,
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
    CalendarApptListView: [],
    CalendarApptList: [],
    selectedDay: new Date(),
    calDateRange: {
      start_date: '',
      end_date: '',
    },
    aptClinicList: [],
    viewType: 'day',
    apptFilterObj: fObj,
    isShowApptFilter: true,
    calSlotObj: null,
    staffRosterObj: null,
    apptCount: 0,
    isFilterChanged: false,
    apptBlockTimeList: [],
    apptListReset: false,
    waitingApptCount: 0,
  },
  reducers: {
    handleApptCalDate: (state, { payload }) => {
      state.selectedDay = payload;
    },
    handleApptCalViewType: (state, { payload }) => {
      state.viewType = payload;
    },
    handleAptFilterBody: (state, { payload }) => {
      if (payload.check === 'staff') {
        if (payload?.newValue) {
          state.apptFilterObj.staff_id = payload?.newValue;
          state.isFilterChanged = true;
        } else {
          state.apptFilterObj.staff_id = payload?.newValue;
          state.calendarSpList = [];
          state.calendarSubSpList = [];
        }
      } else if (payload.check === 'sp') {
        state.apptFilterObj.sp_id = payload?.newValue;
        state.apptFilterObj.sub_sp_id = payload?.subSpValue;
        state.isFilterChanged = true;
      }
      // else if (payload.check === 'subSp') {
      //   state.apptFilterObj.sub_sp_id = payload?.newValue;
      // }
      else if (payload.check === 'patient') {
        state.apptFilterObj.patient_id = payload?.newValue;
        state.isFilterChanged = true;
      } else if (payload.check === 'apptStatus') {
        state.apptFilterObj.appt_status = payload?.newValue;
        state.isFilterChanged = true;
      } else if (payload.check === 'apptDate') {
        state.apptFilterObj.appt_date = new Date(payload?.newValue);
        state.isFilterChanged = true;
      } else if (payload.check === 'filterCheck') {
        state.isFilterChanged = payload.newValue;
      }
    },
    handleApptFilterIcons: (state, { payload }) => {
      if (payload.check === 'calendarRefresh') {
        state.apptFilterObj = fObj;
      } else if (payload.check === 'apptListRefresh') {
        state.apptListReset = payload?.value;
      } else if (payload.check === 'hideShow') {
        state.isShowApptFilter = payload?.value;
      }
    },
    handleAptBlockList: (state, { payload }) => {
      if (payload.type === 'add') {
        state.apptBlockTimeList = [
          ...state.apptBlockTimeList,
          {
            id: payload?.newAptObj?.id,
            start_time: payload?.newAptObj?.start_time,
            end_time: payload?.newAptObj?.end_time,
            reason: 'There is already an appointment here.',
          },
        ];
      } else if (payload.type === 'delete') {
        var arr = state.apptBlockTimeList?.filter((i) => i?.id !== payload.event?.id);
        state.apptBlockTimeList = arr;
      } else if (payload.type === 'update') {
        const apptBreakArr = [...state.apptBlockTimeList];
        const fIndex = apptBreakArr?.findIndex((i) => i?.id === payload?.eventId);
        if (fIndex > -1) {
          const newBreakObj = {
            ...apptBreakArr[fIndex],
            start_time: payload?.newObj?.start_time,
            end_time: payload?.newObj?.end_time,
          };
          console.log({ newBreakObj });
          apptBreakArr[fIndex] = newBreakObj;
          state.apptBlockTimeList = apptBreakArr;
        }
      } else if (payload.type === 'removeSame') {
        const apptBreakArr = [...state.apptBlockTimeList];
        const fIndex = apptBreakArr?.findIndex((i) => i?.id === payload?.eventId);
        if (fIndex > -1) {
          const newBreakObj = {
            ...apptBreakArr[fIndex],
            start_time: payload?.newObj?.start_time,
            end_time: payload?.newObj?.end_time,
          };
          apptBreakArr[fIndex] = newBreakObj;
          state.apptBlockTimeList = apptBreakArr;
        }

        // var s1 = moment(payload.event?.start_time, 'h:mm A').clone().add(1, 'minutes');
        // var e1 = moment(payload.event?.end_time, 'h:mm A').clone().subtract(1, 'minutes');
        // const startTime = moment(s1, 'HH:mm');
        // const endTime = moment(e1, 'HH:mm');
        // var arr = [];
        // state.apptBlockTimeList?.map((i) => {
        //   const sTime = moment(i?.start_time, 'HH:mm');
        //   const eTime = moment(i?.end_time, 'HH:mm');
        //   const isStart = startTime.isBetween(sTime, eTime) || startTime.isSame(sTime, eTime);
        //   const isEnd = endTime.isBetween(sTime, eTime) || endTime.isSame(sTime, eTime);
        //   if (isStart || isEnd) {
        //     console.log(current(i), 'sf');
        //   } else {
        //     arr.push(i);
        //   }
        // });
      }
    },
    handleAptList: (state, { payload }) => {
      if (payload.type === 'addUpdate') {
        const apptArr = [...state.CalendarApptList];
        const findOne = apptArr?.findIndex((i) => i?.id === payload?.newAptObj?.id);
        if (findOne > -1) {
          console.log(1);
          apptArr[findOne] = payload?.newAptObj;
        } else {
          console.log(2);
          apptArr.push(payload?.newAptObj);
          state.apptCount = apptArr?.length;
        }
        console.log({ apptArr });
        state.CalendarApptList = apptArr;
        state.CalendarApptListView = apptArr;
      } else if (payload.type === 'aptDelete') {
        const apptArr = [...state.CalendarApptList];
        const filterArr = apptArr?.filter((i) => i?.id !== payload?.newAptObj?.id);
        state.CalendarApptList = filterArr;
        state.CalendarApptListView = filterArr;
        state.apptCount = filterArr?.length;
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
        state.staffRosterObj = data?.roster_info;
        state.waitingApptCount = data?.waiting_appt || 0;
      }
    },
    ['apptCalendar/CalendarPatient/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.calendarPatientList = data?.data;
      }
    },
    ['apptCalendar/CalendarApptsListView/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        const { arr1, arr3, arr4 } = handleBreakSlots(
          state.staffRosterObj,
          state.apptFilterObj?.staff_id?.id,
          state.selectedDay
        );
        state.CalendarApptListView = [...data?.data, ...arr1, ...arr3];
        state.apptBlockTimeList = arr4;
      }
    },
    ['apptCalendar/CalendarApptsDayView/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        const { arr1, arr3, arr4 } = handleBreakSlots(
          state.staffRosterObj,
          state.apptFilterObj?.staff_id?.id,
          state.selectedDay
        );
        state.CalendarApptList = [...data?.data, ...data?.class_appointment, ...arr1, ...arr3];
        state.apptCount = data?.data?.length;
        state.apptBlockTimeList = arr4;
      }
    },
    ['apptCalendar/CalendarApptsWeekMonthView/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        var loopApptList = [];
        data?.rosterInfo?.map((i) => {
          var staffObj = {
            temp_break: i?.temp_break,
            book_time: i?.book_time,
            custom_break: i?.custom_break,
          };
          const { arr1, arr3, arr4 } = handleBreakSlots(staffObj, state.apptFilterObj?.staff_id?.id, i?.roster_date);
          loopApptList.push(...arr1, ...arr3);
        });
        // console.log(loopApptList, 'loopApptList');
        state.CalendarApptList = [...data?.data, ...data?.class_appointment, ...loopApptList];
        // state.apptBlockTimeList = arr4;

        state.apptCount = data?.data?.length;
      }
    },
    ['apptCalendar/GetStaffRoster/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.staffRosterObj = data?.roster_info;
      }
    },
    ['apptCalendar/ApptDragDrop/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        // state.staffRosterObj = data?.roster_info;
      }
    },
  },
});

export const {
  handleApptCalDate,
  handleApptCalViewType,
  handleAptFilterBody,
  handleApptFilterIcons,
  handleAptBlockList,
  handleAptList,
} = ApptCalendarSlice.actions;

export default ApptCalendarSlice.reducer;

const handleBreakSlots = (rosterObj, resourceId, calDate) => {
  var date = new Date(calDate);
  var arr1 = [];
  var arr2 = [];
  var arr3 = [];
  var arr4 = [];
  rosterObj?.temp_break?.map((i) => {
    const s = i?.start_time?.split(':');
    const e = i?.end_time?.split(':');
    const slotStart = new Date(date.getFullYear(), date.getMonth(), date.getDate(), s[0], s[1], s[2]);
    const slotEnd = new Date(date.getFullYear(), date.getMonth(), date.getDate(), e[0], e[1], e[2]);
    arr1.push({
      ...i,
      start: slotStart,
      end: slotEnd,
      title: i?.reason,
      resourceId,
    });
    arr4.push({
      ...i,
      reason: i?.reason,
    });
  });
  rosterObj?.book_time?.map((i) => {
    const s = i?.start_time?.split(':');
    const e = i?.end_time?.split(':');
    const slotStart = new Date(date.getFullYear(), date.getMonth(), date.getDate(), s[0], s[1], s[2]);
    const slotEnd = new Date(date.getFullYear(), date.getMonth(), date.getDate(), e[0], e[1], e[2]);
    arr2.push({
      start: slotStart,
      end: slotEnd,
      title: 'There is already an appointment here.',
      resourceId,
    });
    arr4.push({
      ...i,
      reason: 'There is already an appointment here.',
    });
  });
  rosterObj?.class_time?.map((i) => {
    const s = i?.start_time?.split(':');
    const e = i?.end_time?.split(':');
    const slotStart = new Date(date.getFullYear(), date.getMonth(), date.getDate(), s[0], s[1], s[2]);
    const slotEnd = new Date(date.getFullYear(), date.getMonth(), date.getDate(), e[0], e[1], e[2]);
    arr2.push({
      start: slotStart,
      end: slotEnd,
      title: 'There is already a class here.',
      resourceId,
    });
    arr4.push({
      ...i,
      reason: 'There is already a class here.',
    });
  });
  rosterObj?.custom_break?.map((i) => {
    const s = i?.start_time?.split(':');
    const e = i?.end_time?.split(':');
    const slotStart = new Date(date.getFullYear(), date.getMonth(), date.getDate(), s[0], s[1], s[2]);
    const slotEnd = new Date(date.getFullYear(), date.getMonth(), date.getDate(), e[0], e[1], e[2]);
    arr3.push({
      ...i,
      start: slotStart,
      end: slotEnd,
      title: 'The Practitioner is on break.',
      resourceId,
    });
    arr4.push({
      ...i,
      reason: 'The Practitioner is on break.',
    });
  });
  // console.log(arr1, arr2, arr3);
  return {
    arr1,
    arr2,
    arr3,
    arr4,
  };
};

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
