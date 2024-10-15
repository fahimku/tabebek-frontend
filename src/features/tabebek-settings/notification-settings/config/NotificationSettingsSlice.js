import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const NotificationSettingsSlice = createSlice({
  name: 'notificationsSettings',
  initialState: {
    appointmentNtsList: [],
    serviceOrderNtsList: [],
    invoicesNtsList: [],
    paymentNtsList: [],
    branchUsers: [],
  },
  reducers: {
    handleApptFormType: (state, { payload }) => {
      state.isConfirmType = payload;
    },
  },
  extraReducers: {
    ['notificationsSettings/getNotificationList/fulfilled']: (state, { payload: { status, data }, meta: { arg } }) => {
      if (status === 200) {
        if (arg.section === 'Appointment') {
          state.appointmentNtsList = data?.data;
        }
        if (arg.section === 'Service Order') {
          state.serviceOrderNtsList = data?.data;
        }
        if (arg.section === 'Invoice') {
          state.invoicesNtsList = data?.data;
        }
        if (arg.section === 'Payments') {
          state.paymentNtsList = data?.data;
        }
      }
    },
    ['notificationsSettings/GetBranchUsers/fulfilled']: (state, { payload: { status, data }, meta: { arg } }) => {
      if (status === 200) {
        state.branchUsers = data?.data;
      }
    },

    ['notificationsSettings/AddNotification/fulfilled']: (_, { payload: { status, data }, meta: { arg } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['notificationsSettings/UpdateNotification/fulfilled']: (_, { payload: { status, data }, meta: { arg } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
  },
});

export const { handleApptFormType, handleNotificationsFilters } = NotificationSettingsSlice.actions;

export default NotificationSettingsSlice.reducer;
