import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const ReferralSettingSlice = createSlice({
  name: 'referralSetting',
  initialState: {
    referralSettingsList: [],
    singleReferralItem: null,
    activityLogs: [],
    SearchReferralData: [],
  },
  reducers: {
    handlereferralApptActivityLogs: (state, { payload }) => {
      const arr = [...state.activityLogs];
      if (payload?.check === 'addUpdate') {
        const addOrReplace = (arr, newObj) => [...arr.filter((o) => o.id !== newObj.id), { ...newObj }];
        state.activityLogs = addOrReplace(arr, payload);
      } else {
        state.activityLogs = [];
      }
    },
  },
  extraReducers: {
    ['referralSetting/AddReferralSetting/fulfilled']: (_, { payload: { status, data } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['referralSetting/GetReferralSettings/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.referralSettingsList = data?.data;
      }
    },
    ['referralSetting/UpdateReferralSetting/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['referralSetting/ViewReferralSettings/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.singleReferralItem = data?.data;
      }
    },
    ['referralSetting/DeleteReferralSetting/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['referralSetting/SearchReferral/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.SearchReferralData = data?.data;
      }
    },
  },
});

export const { handlereferralApptActivityLogs } = ReferralSettingSlice.actions;
export default ReferralSettingSlice.reducer;
