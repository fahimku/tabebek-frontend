import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const CommunicationsEmailSettingSlice = createSlice({
  name: 'communicationsEmailSetting',
  initialState: {
    ApptConfirmationTemplatesList: [],
    isConfirmType: '',
    singleFormData: null,
    patientConfirmationTemplatesList: [],
    patientIsConfirmType: '',
    patientSingleFormData: null,
    isClone: null,
    singleWelcomeFormData: null,
    singleWhatsAppFormData: null,
  },
  reducers: {
    handleApptFormType: (state, { payload }) => {
      state.isConfirmType = payload;
    },
    handleWhatsAppFormEdit: (state, { payload }) => {
      state.singleWhatsAppFormData = payload;
    },
    handleApptConfirmFormEdit: (state, { payload }) => {
      state.singleFormData = payload;
    },
    handleApptConfirmationSettingList: (state, { payload }) => {
      const arr = state.ApptConfirmationTemplatesList.filter((item) => item?.id !== payload);
      state.ApptConfirmationTemplatesList = arr;
    },
    ApptCloneStatus: (state, action) => {
      state.isClone = action.payload;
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
    CleanApptStatus: (state) => {
      state.isClone = null;
    },
  },
  extraReducers: {
    ['communicationsEmailSetting/CreateApptConfirmationTemplate/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.isClone = null;
        toast.success(data?.message);
      }
    },
    ['communicationsEmailSetting/UpdateApptConfirmationTemplate/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['communicationsEmailSetting/GetApptConfirmationTemplates/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.ApptConfirmationTemplatesList = data?.data;
      }
    },
    ['communicationsEmailSetting/ApptConfirmationTemplatesDelete/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['communicationsEmailSetting/AddAppointmentSettings/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['communicationsEmailSetting/UpdateAppointmentSettings/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['communicationsEmailSetting/PositionAppointmentSettings/fulfilled']: (_, { payload: { data, status } }) => {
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
  handleWhatsAppFormEdit,
  handleApptConfirmationSettingList,
  ApptCloneStatus,
  CleanApptStatus,
} = CommunicationsEmailSettingSlice.actions;

export default CommunicationsEmailSettingSlice.reducer;
