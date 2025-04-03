import { createSlice, current } from '@reduxjs/toolkit';
import moment from 'moment';
import { removeDuplicates } from 'src/utils/removeDuplicateValue';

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
  staff_id: [],
  sp_id: spAllObj,
  sub_sp_id: subSpAllObj,
  appt_date: new Date(),
  patient_id: null,
  appt_status: { id: 999, name: 'All' },
};

const ApptCalendarSlice = createSlice({
  name: 'apptCalendar',
  initialState: {
    aptLoading: false,
    calendarStaffList: [],
    calendarSpList: [spAllObj],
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
    staffRosterObj: {
      practitioner: [], // Initialize as an empty array
    },
    apptCount: 0,
    isFilterChanged: false,
    apptBlockTimeList: [],
    apptDocWaitingList: [],
    apptListReset: false,
    waitingApptCount: 0,
    blockList: null,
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
          state.apptFilterObj.sp_id = spAllObj;
          state.apptFilterObj.sub_sp_id = subSpAllObj?.id;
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
          apptArr[findOne] = payload?.newAptObj;
        } else {
          apptArr.push(payload?.newAptObj);
          state.apptCount = apptArr?.length;
        }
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
    ['apptCalendar/CalendarStaffBluk/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.calendarStaffList = data?.data;
      }
    },
    ['apptCalendar/CalendarSpStaff/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        var newSpList = [...state.calendarSpList, ...data?.data];
        state.calendarSpList = removeDuplicates(newSpList);
        state.SpListForPopUp = data?.data;
        state.calSlotObj = data?.slot_info;
        state.waitingApptCount = data?.waiting_appt || 0;
        var lastDoc = state.apptFilterObj?.staff_id[state.apptFilterObj?.staff_id?.length - 1];
        var newDocArr = [
          ...state.staffRosterObj.practitioner,
          {
            id: lastDoc?.id,
            name: lastDoc?.name,
            resourceId: lastDoc?.id,
            roster_info: data?.roster_info || null,
          },
        ];
        const uArr = removeDuplicates(newDocArr);
        state.staffRosterObj = {
          practitioner: uArr,
        };
        const newBlockObj = computeBlockedSlots(
          {
            practitioner: uArr,
          },
          state.apptFilterObj?.appt_date
        );
        state.blockList = newBlockObj;
      }
    },
    ['apptCalendar/CalendarPatient/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.calendarPatientList = data?.data;
      }
    },
    ['apptCalendar/CalendarApptsListView/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        const { arr1, arr3, arr4 } = handleBreakSlots(state.staffRosterObj, state.selectedDay);
        state.CalendarApptListView = [...data?.data, ...arr1, ...arr3];
        state.apptBlockTimeList = arr4;
      }
    },
    ['apptCalendar/CalendarApptsDayView/fulfilled']: (state, { payload }) => {
      const { result, body } = payload;
      if (result?.status === 200) {
        const { arr1, arr3, arr4 } = handleBreakSlots(state.staffRosterObj, state.selectedDay);
        console.log({ arr1, arr3 });
        state.CalendarApptList = [...result?.data?.data, ...result?.data?.class_appointment, ...arr1, ...arr3];
        state.apptCount = groupEventsByUser(result?.data?.data);
        state.apptBlockTimeList = arr4;
        state.apptDocWaitingList = result?.data?.doctor_info || [];
        var lastDoc = state.apptFilterObj?.staff_id[state.apptFilterObj?.staff_id?.length - 1];
        var newDocArr = [
          ...state.staffRosterObj.practitioner,
          {
            id: lastDoc?.id,
            name: lastDoc?.name,
            resourceId: lastDoc?.id,
            roster_info: result?.data?.roster_info || null,
          },
        ];
        const uArr = removeDuplicates(newDocArr);
        state.staffRosterObj = {
          practitioner: uArr,
        };
        const newBlockObj = computeBlockedSlots(
          {
            practitioner: uArr,
          },
          dateFormate(body?.date)
        );
        state.blockList = newBlockObj;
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
          const { arr1, arr3, arr4 } = handleBreakSlots(staffObj, i?.roster_date);
          loopApptList.push(...arr1, ...arr3);
        });
        // console.log(loopApptList, 'loopApptList');
        state.CalendarApptList = [...data?.data, ...data?.class_appointment, ...loopApptList];

        state.apptCount = groupEventsByUser(data?.data);
      }
    },
    ['apptCalendar/GetStaffRoster/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        const newBlockObj = computeBlockedSlots(data, state.apptFilterObj?.appt_date);
        state.blockList = newBlockObj;
        state.staffRosterObj = data;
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

export const dateFormate = (date) => {
  // Split the date into day, month, and year
  const [day, month, year] = date.split('-').map(Number);

  // Create a new Date object (month is zero-based, so subtract 1)
  const parsedDate = new Date(year, month - 1, day);

  // Convert to the desired format
  const formattedDate = parsedDate.toString();
  return formattedDate;
};

const handleBreakSlots = (rosterObj, calDate) => {
  var date = new Date(calDate);
  var arr1 = [];
  var arr2 = [];
  var arr3 = [];
  var arr4 = [];
  rosterObj?.practitioner?.map((dItem) => {
    dItem?.roster_info?.temp_break?.map((i) => {
      const s = i?.start_time?.split(':');
      const e = i?.end_time?.split(':');
      const slotStart = new Date(date.getFullYear(), date.getMonth(), date.getDate(), s[0], s[1], s[2]);
      const slotEnd = new Date(date.getFullYear(), date.getMonth(), date.getDate(), e[0], e[1], e[2]);
      arr1.push({
        ...i,
        start: slotStart,
        end: slotEnd,
        title: i?.reason,
        resourceId: dItem?.id,
      });
      arr4.push({
        ...i,
        reason: i?.reason,
      });
    });
    dItem?.roster_info?.book_time?.map((i) => {
      const s = i?.start_time?.split(':');
      const e = i?.end_time?.split(':');
      const slotStart = new Date(date.getFullYear(), date.getMonth(), date.getDate(), s[0], s[1], s[2]);
      const slotEnd = new Date(date.getFullYear(), date.getMonth(), date.getDate(), e[0], e[1], e[2]);
      arr2.push({
        start: slotStart,
        end: slotEnd,
        title: 'There is already an appointment here.',
        resourceId: dItem?.id,
      });
      arr4.push({
        ...i,
        reason: 'There is already an appointment here.',
      });
    });
    dItem?.roster_info?.class_time?.map((i) => {
      const s = i?.start_time?.split(':');
      const e = i?.end_time?.split(':');
      const slotStart = new Date(date.getFullYear(), date.getMonth(), date.getDate(), s[0], s[1], s[2]);
      const slotEnd = new Date(date.getFullYear(), date.getMonth(), date.getDate(), e[0], e[1], e[2]);
      arr2.push({
        start: slotStart,
        end: slotEnd,
        title: 'There is already a class here.',
        resourceId: dItem?.id,
      });
      arr4.push({
        ...i,
        reason: 'There is already a class here.',
      });
    });
    dItem?.roster_info?.custom_break?.map((i) => {
      const s = i?.start_time?.split(':');
      const e = i?.end_time?.split(':');
      const slotStart = new Date(date.getFullYear(), date.getMonth(), date.getDate(), s[0], s[1], s[2]);
      const slotEnd = new Date(date.getFullYear(), date.getMonth(), date.getDate(), e[0], e[1], e[2]);
      arr3.push({
        ...i,
        start: slotStart,
        end: slotEnd,
        title: 'The Practitioner is on break.',
        resourceId: dItem?.id,
      });
      arr4.push({
        ...i,
        reason: 'The Practitioner is on break.',
      });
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

const groupEventsByUser = (events) => {
  return events?.reduce((acc, event) => {
    acc[event?.resourceId] = (acc[event?.resourceId] || 0) + 1;
    return acc;
  }, {});
};
export const computeBlockedSlots = (SRObj, sDate) => {
  const blockedSlots = new Map();

  SRObj?.practitioner?.forEach((practitioner) => {
    const rosterInfo = practitioner?.roster_info;

    if (!rosterInfo?.roster?.available_status) {
      // Block the entire day if unavailable
      let currentTime = new Date(new Date(sDate).setHours(0, 0, 0, 0)); // 00:00
      const endOfDay = new Date(new Date(sDate).setHours(23, 59, 59, 999)); // 23:59
      while (currentTime <= endOfDay) {
        blockedSlots.set(`${currentTime.toISOString()}_${practitioner.id}`, 'Unavailable - Inactive Status');
        currentTime = new Date(currentTime.getTime() + 15 * 60 * 1000); // Increment by 15 minutes
      }
      return;
    }

    // const startTime = new Date(`${sDate} ${rosterInfo?.roster?.start_time}`);
    // const endTime = new Date(`${sDate} ${rosterInfo?.roster?.end_time}`);

    const startTime = new Date(new Date(sDate).toDateString() + ' ' + rosterInfo?.roster?.start_time);
    const endTime = new Date(new Date(sDate).toDateString() + ' ' + rosterInfo?.roster?.end_time);

    // Block before available start time
    let currentTime = new Date(new Date(sDate).setHours(0, 0, 0, 0));
    while (currentTime < startTime) {
      blockedSlots.set(`${currentTime.toISOString()}_${practitioner.id}`, 'Out of Schedule');
      currentTime = new Date(currentTime.getTime() + 15 * 60 * 1000);
    }

    // Block after available end time
    currentTime = endTime;
    while (currentTime < new Date(new Date(sDate).setHours(23, 59, 59, 999))) {
      blockedSlots.set(`${currentTime.toISOString()}_${practitioner.id}`, 'Out of Schedule');
      currentTime = new Date(currentTime.getTime() + 15 * 60 * 1000);
    }

    // **Handle custom breaks and events**
    const breaksOrEvents =
      [
        ...(rosterInfo?.book_time || []),
        ...(rosterInfo?.class_time || []),
        ...(rosterInfo?.custom_break || []),
        ...(rosterInfo?.temp_break || []),
      ] || [];

    breaksOrEvents?.forEach((event) => {
      const breakSTime = new Date(`${sDate} ${event?.start_time}`);
      const breakETime = new Date(`${sDate} ${event?.end_time}`);

      let currentTime = breakSTime;
      while (currentTime < breakETime) {
        const nextSlotTime = new Date(Math.min(currentTime.getTime() + (breakETime - breakSTime), breakETime));
        blockedSlots.set(`${currentTime.toISOString()}_${practitioner.id}`, event?.reason || 'Booked Slot');
        currentTime = nextSlotTime; // Move forward by the exact break duration
        // currentTime = new Date(currentTime?.getTime() + 15 * 60 * 1000);
      }
    });
  });

  return blockedSlots;
};

// export const isRangeBlocked = (start, end, resourceId, bSlots) => {
//   let currentTime = new Date(start);
//   let endTime = new Date(end);

//   while (currentTime < endTime) {
//     const slotKey = `${currentTime.toISOString()}_${resourceId}`;

//     if (bSlots?.has(slotKey)) {
//       const reason = bSlots?.get(slotKey);

//       // Find the next blocked slot time if available
//       let nextBlockedTime = new Date(currentTime.getTime() + 15 * 60 * 1000); // Default step

//       for (let [key, value] of bSlots.entries()) {
//         if (key.includes(`_${resourceId}`)) {
//           let blockedTime = new Date(key.split("_")[0]); // Extract time from key
//           if (blockedTime > currentTime && blockedTime < nextBlockedTime) {
//             nextBlockedTime = blockedTime; // Adjust to the nearest blocked time
//           }
//         }
//       }

//       return { status: true, reason }; // Slot is blocked
//     }

//     // Move to the next nearest time (dynamic adjustment)
//     currentTime = new Date(currentTime.getTime() + 15 * 60 * 1000);
//   }

//   return false; // All slots are valid
// };

export const isRangeBlocked = (start, end, resourceId, bSlots) => {
  // console.log({ start, end, resourceId, bSlots });
  let currentTime = new Date(start),
    endTime = new Date(end);

  while (currentTime < endTime) {
    const slotKey = `${currentTime.toISOString()}_${resourceId}`;

    if (bSlots?.has(slotKey)) {
      const reason = bSlots?.get(slotKey);
      return { status: true, reason }; // Slot is blocked
    }

    currentTime = new Date(currentTime.getTime() + 15 * 60 * 1000);
  }

  return false; // All slots are valid
};

export const removeBlockedSlot = (blockedSlots, resourceId, start, end) => {
  const updatedBlockedSlots = new Map(blockedSlots);
  const startTime = new Date(start);
  const endTime = new Date(end);

  // Iterate through the range and remove slots
  let currentTime = new Date(startTime);
  while (currentTime < endTime) {
    const slotKey = `${currentTime.toISOString()}_${resourceId}`;
    if (updatedBlockedSlots.has(slotKey)) {
      updatedBlockedSlots.delete(slotKey); // Remove the slot from the map
    }
    currentTime = new Date(currentTime.getTime() + 15 * 60 * 1000); // Increment by 15 minutes
  }
  return updatedBlockedSlots;
};
