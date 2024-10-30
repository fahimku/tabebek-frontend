import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const CommunicationsSmsSettingSlice = createSlice({
  name: 'communicationsSmsSetting',
  initialState: {
    ApptConfirmationTemplatesList: [],
    isConfirmType: '',
    singleFormData: null,
    patientConfirmationTemplatesList: [],
    patientIsConfirmType: '',
    patientSingleFormData: null,
    singleWelcomeFormData: null,
    singleWhatsAppFormData: null,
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
    handlePatientFormType: (state, { payload }) => {
      state.patientIsConfirmType = payload;
    },
    handlePatientConfirmFormEdit: (state, { payload }) => {
      state.patientSingleFormData = payload;
    },
    handlePatientConfirmationSettingList: (state, { payload }) => {
      const arr = state.patientConfirmationTemplatesList.filter((item) => item?.id !== payload);
      state.patientConfirmationTemplatesList = arr;
    },
    handleWelcomeFormEdit: (state, { payload }) => {
      state.singleWelcomeFormData = payload;
    },
    handleWhatsAppFormEdit: (state, { payload }) => {
      state.singleWhatsAppFormData = payload;
    },
  },
  extraReducers: {
    ['communicationsSmsSetting/CreateApptConfirmationTemplate/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['communicationsSmsSetting/UpdateApptConfirmationTemplate/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['communicationsSmsSetting/GetApptConfirmationTemplates/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.ApptConfirmationTemplatesList = data?.data;
      }
    },
    ['communicationsSmsSetting/ApptConfirmationTemplatesDelete/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['communicationsSmsSetting/AddAppointmentSettings/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['communicationsSmsSetting/UpdateAppointmentSettings/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['communicationsSmsSetting/PositionAppointmentSettings/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
  },
});

export const {
  handleApptFormType,
  handleWelcomeFormEdit,
  handleApptConfirmFormEdit,
  handleApptConfirmationSettingList,
  handleWhatsAppFormEdit,
} = CommunicationsSmsSettingSlice.actions;

export default CommunicationsSmsSettingSlice.reducer;
