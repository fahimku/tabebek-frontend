import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const GeneralSettingsSlice = createSlice({
  name: 'generalSettings',
  initialState: {
    cancelationDropdown: [],
  },
  reducers: {
    handleApptFormType: (state, { payload }) => {
      state.isConfirmType = payload;
    },
  },
  extraReducers: {
    ['generalSettings/CancelationDropdown/fulfilled']: (state, { payload: { data } }) => {
      if (data.success) {
        state.cancelationDropdown = data?.data;
      }
    },

    ['generalSettings/UpdateCancelationSetting/fulfilled']: (_, { payload: { data } }) => {
      if (data.success) {
        toast.success(data?.message);
      }
    },
    ['generalSettings/AddCancelationSetting/fulfilled']: (_, { payload: { data } }) => {
      if (data.success) {
        toast.success(data?.message);
      }
    },
  },
});

export const { handleApptFormType, handleNotificationsFilters } = GeneralSettingsSlice.actions;

export default GeneralSettingsSlice.reducer;
