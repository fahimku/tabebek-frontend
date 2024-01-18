import { createSlice, current } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import { toHoursAndMinutes, toSeconds } from 'src/constants/helper';

const ClassApptSlice = createSlice({
  name: 'classAppt',
  initialState: {
    aptLoading: false,
    classApptObj: null,
    aptClassDoctors: [],
    docTimingList: [],
  },
  reducers: {
    handleConsentApiCall: (state, { payload }) => {
      state.isConsentApiCall = payload;
    },
    handleClassDocTime: (state, { payload }) => {
      var newArr = [];
      var t1 = toSeconds(payload?.doctor?.roster?.start_time);
      var t2 = toSeconds(payload?.doctor?.roster?.end_time);
      var minsPerRows = Number(5) * 60;

      if (payload?.doctor?.roster?.available_status) {
        for (t1; t1 < t2; t1 = t1 + minsPerRows) {
          var t1Time = toHoursAndMinutes(t1);
          var newObj = {
            time: t1Time?.slice(0, 5),
            status: false,
          };

          payload?.doctor?.break_time?.map((breakTime) => {
            if (t1 >= toSeconds(breakTime?.start_time) && t1 < toSeconds(breakTime?.end_time)) {
              newObj.status = true;
            }
          });

          newArr.push(newObj);
        }
      }

      state.docTimingList = newArr;
    },
    handleClsObj: (state, { payload }) => {
      state.classApptObj = null;
    },
  },
  extraReducers: {
    ['classAppt/GetSingleClassAppt/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.classApptObj = data?.data;
      }
    },
    ['classAppt/UpdateSingleClassAppt/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['classAppt/GetAptDoctors/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.aptClassDoctors = data?.data;
      }
    },
    ['classAppt/DeleteClassPatient/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
  },
});

export const { handleAptLoading, handleClassDocTime, handleClsObj } = ClassApptSlice.actions;

export default ClassApptSlice.reducer;
