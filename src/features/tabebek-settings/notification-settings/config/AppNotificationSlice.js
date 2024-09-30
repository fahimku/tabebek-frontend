import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const AppNotificationSlice = createSlice({
  name: 'apptsettings',
  initialState: {
    ApptConfirmationTemplatesList: [],
    isConfirmType: '',
    singleFormData: null,
  },
  reducers: {
    handleApptFormType: (state, { payload }) => {
      state.isConfirmType = payload;
    },
  },
  extraReducers: {
    ['apptsettings/CreateApptConfirmationTemplate/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
  },
});

export const { handleApptFormType, handleApptConfirmFormEdit, handleApptConfirmationSettingList } =
  AppNotificationSlice.actions;

export default AppNotificationSlice.reducer;
