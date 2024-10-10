import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const PatientSettingSlice = createSlice({
  name: 'patientSetting',
  initialState: {
    ApptConfirmationTemplatesList: [],
    isConfirmType: '',
    singleFormData: null,
  },
  reducers: {
    handleApptFormType: (state, { payload }) => {
      state.isConfirmType = payload;
    },
    handleApptConfirmFormEdit: (state, { payload }) => {
      state.singleFormData = payload;
    },
    handleApptConfirmationSettingList: (state, { payload }) => {
      const arr = state.ApptConfirmationTemplatesList.filter((item) => item?.id !== payload);
      state.ApptConfirmationTemplatesList = arr;
    },
  },
  extraReducers: {
    ['patientSetting/CreateApptConfirmationTemplate/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['patientSetting/UpdateApptConfirmationTemplate/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['patientSetting/GetApptConfirmationTemplates/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.ApptConfirmationTemplatesList = data?.data;
      }
    },
    ['patientSetting/ApptConfirmationTemplatesDelete/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['patientSetting/AddAppointmentSettings/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['patientSetting/UpdateAppointmentSettings/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['patientSetting/PositionAppointmentSettings/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
  },
});

export const { handleApptFormType, handleApptConfirmFormEdit, handleApptConfirmationSettingList } =
  PatientSettingSlice.actions;

export default PatientSettingSlice.reducer;
