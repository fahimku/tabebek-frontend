import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
// import { toast } from "react-toastify";

const HeaderSlice = createSlice({
  name: 'header',
  initialState: {
    countriesList: [],
    logedinBusinessunitList: [],
    notificationCount: 0,
  },
  reducers: {
    handleNotifications: (state, { payload }) => {
      state.notificationCount += 1;
    },
  },
  extraReducers: {
    ['header/ResetState/fulfilled']: (state, { payload: { status } }) => {
      if (status === 200) {
        console.log('done');
      }
    },
    ['header/GetUserProfile/fulfilled']: (
      state,
      {
        payload: {
          data: { data },
          status,
        },
      }
    ) => {
      if (status === 200) {
        state.countriesList = data;
      }
    },
    ['header/ChangeBusinessUnit/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['header/GetLogedinBusinessUnits/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.logedinBusinessunitList = data?.data;
      }
    },
    ['header/ChangePassword/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.warn(data?.message);
      }
    },
  },
});

export const { handleNotifications } = HeaderSlice.actions;

export default HeaderSlice.reducer;
