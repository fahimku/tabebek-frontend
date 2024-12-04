import { createSlice } from '@reduxjs/toolkit';

const NotificationSlice = createSlice({
  name: 'notifications',

  initialState: {
    notifications: [],
    notificationsCount: 0,
  },

  reducers: {
    clearNotifications: (state) => {
      state.notifications = [];
      state.notificationsCount = 0;
    },
  },

  extraReducers: {
    ['AllNotifications/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        // Add new notifications to the list
        // state.notifications = [...state.notifications, ...(data?.data || [])];
        state.notifications = data?.data;
        // Set total count from API response
        if (data?.total_rows) {
          state.notificationsCount = data.total_rows;
        }
      }
    },
  },
});

export const { clearNotifications } = NotificationSlice.actions;
export default NotificationSlice.reducer;
