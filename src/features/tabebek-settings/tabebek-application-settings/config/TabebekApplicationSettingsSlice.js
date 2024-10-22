import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const TabebekApplicationSettingsSlice = createSlice({
  name: 'tabebekApplicationSettings',
  initialState: {
    askList: [],
    askFilters: {
      patient_id: '',
      status: '',
      start_date: '',
      end_date: '',
    },
  },
  reducers: {
    handleAskFilters: (state, { payload }) => {
      state.askFilters[payload.check] = payload.value;
    },
  },
  extraReducers: {
    ['tabebekApplicationSettings/GetAskTabebek/fulfilled']: (state, { payload: { data } }) => {
      if (data.success) {
        state.askList = data?.data;
      }
    },
    ['tabebekApplicationSettings/AddUpdateSplash/fulfilled']: (_, { payload: { data } }) => {
      if (data.success) {
        toast.success(data?.message);
      }
    },
    ['tabebekApplicationSettings/ChangeAdvertisementPosition/fulfilled']: (_, { payload: { data } }) => {
      if (data.success) {
        toast.success(data?.message);
      }
    },
    ['tabebekApplicationSettings/UpdateAdvertisement/fulfilled']: (_, { payload: { data } }) => {
      if (data.success) {
        toast.success(data?.message);
      }
    },
    ['tabebekApplicationSettings/AddAdvertisement/fulfilled']: (_, { payload: { data } }) => {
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

export const { handleAskFilters } = TabebekApplicationSettingsSlice.actions;

export default TabebekApplicationSettingsSlice.reducer;
