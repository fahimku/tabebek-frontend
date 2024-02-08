import { createSlice, current } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import { toHoursAndMinutes, toSeconds } from 'src/constants/helper';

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

const DocBreakTimeSlice = createSlice({
  name: 'docBreakTime',
  initialState: {
    selectedBreakTime: [],
    breakTimeTableList: [],
    docBreakTimeList: [],
    docBreakTimeObj: {},
  },
  reducers: {
    handleDocBreakTimeList: (state, { payload }) => {
      if (payload?.check === 'add') {
        var arr = [...state.selectedBreakTime];
        // var arr1 = [];
        // var arr2 = [];
        // arr?.forEach((item) => {
        //   item?.startTimeList?.map((sItem) => {
        //     if (toSeconds(sItem?.time) > toSeconds(item?.start_time?.start_time)) {
        //       sItem.status = true;
        //     }
        //   });
        //   payload.obj.startTimeList = item?.startTimeList;
        // });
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
    handleUpdateDocBreakTime: (state, { payload }) => {
      if (payload?.check === 'edit') {
        state.docBreakTimeObj = payload?.breakObj;
      } else {
        state.docBreakTimeObj = {};
      }
    },
  },
  extraReducers: {
    ['docBreakTime/GetDocBreakTime/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.docBreakTimeList = data?.data;
      }
    },
    ['docBreakTime/AddDocBreakTime/fulfilled']: (_, { payload: { status, data } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['docBreakTime/UpdateBreakTime/fulfilled']: (_, { payload: { status, data } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['docBreakTime/DeleteDocBreakTime/fulfilled']: (_, { payload: { status, data } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
  },
});

export const { handleSubSpecList, handleDocBreakTimeList, handleUpdateDocBreakTime } = DocBreakTimeSlice.actions;

export default DocBreakTimeSlice.reducer;
