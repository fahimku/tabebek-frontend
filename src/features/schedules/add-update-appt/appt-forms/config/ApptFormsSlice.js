import { createSlice, current } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const ApptFormsSlice = createSlice({
  name: 'apptforms',
  initialState: {
    attendanceFormsList: [],
    selectedAttendanceForm: [],
    selectedConsentForm: [],
    selectedTemplateForm: [],
    selectedTemplateTreatmentPlan: [],
    selectedTemplateConsentForm: [],
    selectedTemplateAttendanceForm: [],
    selectedTemplatePolicyForm: [],
    shareTemplateForm: [],
    selectedPatientTemplate: null,
    childsParkTemplateForm: []
  },
  reducers: {
    handleApptAttendanceForm: (state, { payload }) => {
      if (payload?.check === 'ADD') {
        state.selectedAttendanceForm = [...state.selectedAttendanceForm, payload?.newValue];
        state.selectedTemplateForm = [...state.selectedTemplateForm, payload?.newValue];
      } else if (payload?.check === 'DELETE') {
        state.selectedAttendanceForm = state.selectedAttendanceForm?.filter((i) => i?.id !== payload?.id);
        state.selectedTemplateForm = state.selectedTemplateForm?.filter((i) => i?.id !== payload?.id);
      }
    },
    handleApptConsentForm: (state, { payload }) => {
      if (payload?.check === 'ADD') {
        state.selectedConsentForm = [...state.selectedConsentForm, payload?.newValue];
      } else if (payload?.check === 'DELETE') {
        state.selectedConsentForm = state.selectedConsentForm?.filter((i) => i?.id !== payload?.id);
      }
    },
  },
  extraReducers: {
    ['apptforms/ApptFormsSearch/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.attendanceFormsList = data?.data;
      }
    },
    ['apptforms/AssignAttendanceToAppt/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['apptforms/ViewAssignedAtts/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.selectedAttendanceForm = data?.data;
      }
    },
    ['apptforms/DeleteAttForm/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    // consents
    ['apptforms/AssignConsentToAppt/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['apptforms/ViewAssignedConsents/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.selectedConsentForm = data?.data;
      }
    },
    ['apptforms/DeleteConsentsForm/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['apptforms/ViewPatientTemplate/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.selectedTemplateForm = data?.data;
        state.selectedTemplateTreatmentPlan = data?.data;
        state.selectedTemplateConsentForm = data?.data;
        state.selectedTemplateAttendanceForm = data?.data;
        state.selectedTemplatePolicyForm = data?.data;
      }
    },
    ['apptforms/AssignPatientTemplateToAppt/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['apptforms/DeletePatientTemplate/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['apptforms/sharePatientTemplate/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.shareTemplateForm = data?.data;
      }
    },
    ['shared/SubmitPatienttemplate/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['apptforms/ViewPatientIDTemplate/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.selectedPatientTemplate = data?.data;
      }
    },
    ['apptforms/UpdatePatientTemplate/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['apptforms/ChildsparkGetAppointmentTemplate/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.childsParkTemplateForm = data?.data;
      }
    },
    ['shared/SubmitChildsparkGetAppointmentTemplate/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
  },
});

export const { handleApptAttendanceForm, handleApptConsentForm } = ApptFormsSlice.actions;

export default ApptFormsSlice.reducer;
