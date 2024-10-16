import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const TabebekApplicationSettingsSlice = createSlice({
  name: 'tabebekApplicationSettings',
  initialState: {
    onBoardingList: [],
  },
  reducers: {
    handleApptFormType: (state, { payload }) => {
      state.isConfirmType = payload;
    },
  },
  extraReducers: {
    ['tabebekApplicationSettings/AddUpdateSplash/fulfilled']: (_, { payload: { data } }) => {
      if (data.success) {
        toast.success(data?.message);
      }
    },
    ['tabebekApplicationSettings/AddOnBoarding/fulfilled']: (_, { payload: { data } }) => {
      if (data.success) {
        toast.success(data?.message);
      }
    },
    ['tabebekApplicationSettings/DeleteSplashScreen/fulfilled']: (_, { payload: { data } }) => {
      if (data.success) {
        toast.success(data?.message);
      }
    },
    ['tabebekApplicationSettings/UpdateOnBoarding/fulfilled']: (_, { payload: { data } }) => {
      if (data.success) {
        toast.success(data?.message);
      }
    },
  },
});

export const { handleApptFormType, handleNotificationsFilters } = TabebekApplicationSettingsSlice.actions;

export default TabebekApplicationSettingsSlice.reducer;
