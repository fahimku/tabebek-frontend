import { createSlice } from '@reduxjs/toolkit';

const NotificationSlice = createSlice({
  name: 'notifications',

  initialState: {
    allNotifications: [],
    newNotifications: [],
    unreadNotifications: [],
    allNotificationsCount: 0,
    newNotificationCount: 0,
    unreadNotificationCount: 0,
  },

  reducers: {
    clearNotifications: (state) => {
      state.allNotifications = [];
      state.newNotifications = [];
      state.unreadNotifications = [];
      state.allNotificationsCount = 0;
      state.newNotificationCount = 0;
      state.unreadNotificationCount = 0;
    },
  },

  extraReducers: {
    ['AllNotifications/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        // Append new notifications to the existing list
        state.allNotifications = [...state.allNotifications, ...(data?.data || [])];

        // Set total count from API response
        if (data?.total_rows) {
          state.allNotificationsCount = data?.total_rows;
        }
      }
    },
    ['NewNotifications/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        // Append new notifications to the existing list
        state.newNotifications = [...state.newNotifications, ...(data?.data || [])];

        // Set total count from API response
        if (data?.total_rows) {
          state.newNotificationCount = data?.total_rows;
        }
      }
    },
    ['UnreadNotifications/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        // Append new notifications to the existing list
        state.unreadNotifications = [...state.unreadNotifications, ...(data?.data || [])];

        // Set total count from API response
        if (data?.total_rows) {
          state.unreadNotificationCount = data?.total_rows;
        }
      }
    },
  },
});

export const { clearNotifications } = NotificationSlice.actions;
export default NotificationSlice.reducer;
