import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
// import { toast } from "react-toastify";

const HeaderSlice = createSlice({
  name: 'header',
  initialState: {
    countriesList: [],
    logedinBusinessunitList: [],
    notificationCount: 0,
    notificationList: [],
  },
  reducers: {
    handleNotifications: (state, { payload }) => {
      if (payload?.check === 'NOTIFY_COUNT') {
        state.notificationCount += 1;
        // state.notificationList = [...state.notificationList, payload?.newObj];
        toast.success(`${payload?.newObj?.notification?.body}`);
      } else if (payload?.check === 'N_COUNT') {
        state.notificationCount = payload?.count;
      } else if (payload?.check === 'UNREAD') {
        state.notificationCount = 0;
        state.notificationList = payload?.list;
      }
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
    ['header/GetLogedinBusinessUnits/fulfilled']: (state, { payload: { data = null, status } }) => {
      if (status === 200) {
        localStorage.setItem('bu_settings', JSON.stringify(data?.data));
        state.logedinBusinessunitList = data?.data;
      }
    },
    ['header/ChangePassword/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['header/UserNotificationList/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.notificationCount = data?.data?.notification_count;
        state.notificationList = data?.data?.notification_list;
      }
    },
  },
});

export const { handleNotifications } = HeaderSlice.actions;

export default HeaderSlice.reducer;
