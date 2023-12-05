import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const ApptSettingSlice = createSlice({
  name: 'apptsettings',
  initialState: {
    ApptConfirmationTemplatesList: [],
    isConfirmType: '',
  },
  reducers: {
    handleApptFormType: (state, { payload }) => {
      state.isConfirmType = payload;
    },
    handleApptConfirmationSettingList: (state, { payload }) => {
      const arr = state.ApptConfirmationTemplatesList.filter((item) => item?.id !== payload);
      state.ApptConfirmationTemplatesList = arr;
    },
  },
  extraReducers: {
    ['apptsettings/CreateApptConfirmationTemplate/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['apptsettings/GetApptConfirmationTemplates/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.ApptConfirmationTemplatesList = data?.data;
      }
    },
    ['apptsettings/ApptConfirmationTemplatesDelete/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
  },
});

export const { handleApptFormType, handleApptConfirmationSettingList } = ApptSettingSlice.actions;

export default ApptSettingSlice.reducer;
