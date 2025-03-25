import { createSlice, current } from '@reduxjs/toolkit';
import moment, { duration } from 'moment';
import { toast } from 'react-toastify';
import { toHoursAndMinutes, toSeconds } from 'src/constants/helper';
import { fTimeString } from 'src/utils/formatTime';
import { weekDays } from 'src/utils/mock';

export const createRecurringBreak = (sDate, eDate, daysArr, slots) => {
  const start = moment(moment(sDate).format('YYYY-MM-DD'));
  const end = moment(moment(eDate).format('YYYY-MM-DD'));
  const specificDays = [];

  // Ensure sDate is always included
  // const sDateExists = daysArr?.some((i) => i?.day === start.format('dddd'));
  specificDays.push({
    break_date: start.clone(),
    day: start.format('dddd'),
    status: true,
    // status: sDateExists ? daysArr.find((i) => i?.day === start.format('dddd'))?.status : false,
    date_break_time: slots,
  });

  for (let date = start.clone().add(1, 'day'); date <= end; date.add(1, 'day')) {
    const findDay = daysArr?.find((i) => i?.day === date.format('dddd') && i?.status);
    if (findDay?.status) {
      specificDays.push({
        break_date: date.clone(),
        day: date.format('dddd'),
        status: true,
        date_break_time: slots,
      });
    }
  }

  return specificDays;
};
const handleTimeList = (docObj) => {
  var newArr = [];
  var t1 = toSeconds(docObj?.roster?.start_time);
  var t2 = toSeconds(docObj?.roster?.end_time);
  var minsPerRows = Number(5) * 60;

  for (t1; t1 < t2; t1 = t1 + minsPerRows) {
    var t1Time = toHoursAndMinutes(t1);
    var newObj = {
      time: t1Time?.slice(0, 5),
      status: false,
    };

    if (docObj?.roster?.available_status) {
      docObj?.break_time?.map((breakTime) => {
        if (t1 >= toSeconds(breakTime?.start_time) && t1 < toSeconds(breakTime?.end_time)) {
          newObj.status = true;
        }
      });
      docObj?.temp_break?.map((tempTime) => {
        if (t1 >= toSeconds(tempTime?.start_time) && t1 < toSeconds(tempTime?.end_time)) {
          newObj.status = true;
        }
      });
    } else {
      newObj.status = true;
    }
    newArr.push(newObj);
  }
  return newArr;
};

const BreakTimeSlice = createSlice({
  name: 'breakTime',
  initialState: {
    selectedBreakTime: [],
    breakTimeTableList: [],

    breakTimeList: [],
    docBreakTimeObj: {},

    editObject: null,
    breakTimeFilter: {
      staff_id: '',
      start_date: '',
      end_date: '',
    },
    //  start new from here
    weekArr: weekDays,
    slots: [],
    breakSpList: [],
    recurringBreakData: [],
    apptBookTimeList: [],
  },
  reducers: {
    handleEditObject: (state, { payload }) => {
      state.editObject = payload;
      if (payload === null) {
        state.slots = [];
        state.weekArr = weekDays;
        state.recurringBreakData = [];
        state.singleBreakData = null;
      } else {
        if (payload.repeat_event) {
          state.weekArr = weekDays.map((val) => {
            let obj = { ...val };
            if (state.editObject.days.includes(val.day)) {
              obj.status = true;
            } else {
              obj.status = false;
            }
            return obj;
          });
        }
        var newArr = payload.break_time?.map((i) => {
          return {
            ...i,
            start_time: fTimeString(i?.start_time),
            end_time: fTimeString(i?.end_time),
          };
        });
        state.slots = newArr;
      }
    },
    handleDocBreakTimeList: (state, { payload }) => {
      if (payload?.check === 'add') {
        var arr = [...state.selectedBreakTime];

        arr.push(payload?.obj);
        state.selectedBreakTime = arr;
      } else if (payload?.check === 'del') {
        var arr = state.selectedBreakTime?.filter((_, index) => index !== payload?.index);
        state.selectedBreakTime = arr;
      } else if (payload?.check === 'timeList') {
        // state.selectedBreakTime[0].startTimeList = handleTimeList(payload?.doctor);
        // state.selectedBreakTime[0].endTimeList = handleTimeList(payload?.doctor);
        state.breakTimeTableList = handleTimeList(payload?.doctor);
      } else if (payload?.check === 'startTime') {
        state.selectedBreakTime[payload?.index].start_time = payload.value;
      } else if (payload?.check === 'endTime') {
        state.selectedBreakTime[payload?.index].end_time = payload.value;
      } else if (payload?.check === 'breakReason') {
        state.selectedBreakTime[payload?.index].reason = payload.value;
      } else if (payload?.check === 'delete') {
      } else {
        state.selectedBreakTime = [];
      }
    },
    handleBreakTimeFilter: (state, { payload }) => {
      state.breakTimeFilter[payload.check] = payload.value;
    },
    handleSlots: (state, { payload }) => {
      if (payload.check === 'ADD') {
        state.slots.push(payload.value);
      } else if (payload.check === 'DELETE') {
        state.slots.splice(payload.index, 1);
      } else if (payload.check === 'EDIT') {
        const item = state.slots[payload.index];
        item[payload.target] = payload.value;
      }
    },

    handleUpdateDocBreakTime: (state, { payload }) => {
      if (payload?.check === 'edit') {
        state.docBreakTimeObj = payload?.breakObj;
      } else {
        state.docBreakTimeObj = {};
      }
    },
    handleDays: (state, { payload }) => {
      var arr = [...state.weekArr];
      if (payload.check === 'add') {
        arr[payload?.index].status = Boolean(payload?.newValue);
        state.weekArr = arr;
      } else if (payload.check === 'list') {
        arr?.map((item) => {
          var isP = payload.newArr?.split(',')?.includes(item?.day);
          if (isP) {
            item.status = true;
          }
        });
        state.weekArr = arr;
      }
    },
    handleBreakRecurring: (state, { payload }) => {
      if (payload?.check === 'RECURRTABLE') {
        // const start = moment(payload.StartDate);
        // const end = moment(payload.endDate);
        // const specificDays = [];
        // for (let date = start.clone(); date.isSameOrBefore(end); date.add(1, 'day')) {
        //   var findDay = payload.daysArr?.find((i) => i?.day === moment(date).format('dddd') && i?.status);
        //   if (findDay?.status) {
        //     specificDays.push({
        //       break_date: date.clone(),
        //       day: moment(date).format('dddd'),
        //       status: true,
        //       date_break_time: state.slots,
        //     });
        //   }
        // }
        const spDays = createRecurringBreak(payload.startDate, payload.endDate, payload.daysArr, state.slots);
        state.recurringBreakData = spDays;
      } else if (payload.check === 'DELETEMAINITEM') {
        state.recurringBreakData.splice(payload.index, 1);
      } else if (payload.check === 'EDITMAINITEM') {
        const item = state.recurringBreakData[payload.index];
        item[payload.target] = payload.value;
      } else if (payload.check === 'DELETE') {
        const arr = [...state.recurringBreakData];
        var newIndex = arr.findIndex((i) => moment(i?.break_date).isSame(moment(payload.selectedDate)));
        const newArr = arr[newIndex]?.date_break_time;
        newArr.splice(payload.index, 1);
        arr[newIndex].date_break_time = newArr;
        state.recurringBreakData = arr;
      } else if (payload.check === 'EDIT') {
        const arr = [...state.recurringBreakData];
        var newIndex = arr.findIndex((i) => moment(i?.break_date).isSame(moment(payload.selectedDate)));
        if (newIndex > -1) {
          const item = arr[newIndex]?.date_break_time[payload.index];
          item[payload.target] = payload.value;
          arr[newIndex].date_break_time[payload.index] = item;
          state.recurringBreakData = arr;
        }
      }
    },
  },
  extraReducers: {
    ['BreakTime/userBreaks/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.breakTimeList = data?.data;
      }
    },
    ['BreakTime/addUserBreaks/fulfilled']: (_, { payload: { status, data } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['BreakTime/ViewBreakTime/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        var newData = data?.data;
        state.singleBreakData = data?.data;
        var dayEventArr = [];
        var newArr = newData?.break_time?.map((i) => {
          return {
            ...i,
            duration: i?.duration,
            start_time: fTimeString(i?.start_time),
            end_time: fTimeString(i?.end_time),
          };
        });

        if (newData?.repeat_event) {
          state.weekArr = weekDays.map((val) => {
            let obj = { ...val };
            if (newData?.days.includes(val.day)) {
              obj.status = true;
            } else {
              obj.status = false;
            }
            return obj;
          });
          newData?.day_event?.map((i) => {
            var innerArr = i?.date_break_time?.map((j) => {
              return {
                ...j,
                duration: j?.duration,
                start_time: fTimeString(j?.start_time),
                end_time: fTimeString(j?.end_time),
              };
            });

            dayEventArr.push({
              ...i,
              date_break_time: innerArr,
            });
          });
        }

        state.slots = newArr;
        state.recurringBreakData = dayEventArr;

        state.breakSpList = [
          {
            id: -1,
            speciality_name: 'All',
          },
          ...newData?.speciality_information,
        ];
      }
    },
    ['breakTime/UpdateBreakTime/fulfilled']: (_, { payload: { status, data } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['BreakTime/deleteUserBreaks/fulfilled']: (_, { payload: { status, data } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['BreakTime/GetBreakSp/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.breakSpList = [
          {
            id: -1,
            speciality_name: 'All',
          },
          ...data?.data,
        ];
      }
    },
    ['BreakTime/UserBookTime/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.apptBookTimeList = data?.data;
      }
    },
  },
});

export const {
  handleSubSpecList,
  handleDocBreakTimeList,
  handleUpdateDocBreakTime,
  handleDays,
  handleBreakTimeFilter,
  handleSlots,
  handleEditObject,
  handleBreakRecurring,
} = BreakTimeSlice.actions;

export default BreakTimeSlice.reducer;
