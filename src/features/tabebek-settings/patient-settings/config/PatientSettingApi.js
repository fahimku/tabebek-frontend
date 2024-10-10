import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

// approval summary
export const CreateApptConfirmationTemplate = createAsyncThunk(
  'patientSetting/CreateApptConfirmationTemplate',
  async (body) =>
    await apiInstance
      .post(`create-reminder-template`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

export const UpdateApptConfirmationTemplate = createAsyncThunk(
  'patientSetting/UpdateApptConfirmationTemplate',
  async (body) =>
    await apiInstance
      .post(`update-reminder-template/${body?.id}`, body?.obj)
      .then((response) => response)
      .catch((error) => error.response)
);

export const GetApptConfirmationTemplates = createAsyncThunk(
  'patientSetting/GetApptConfirmationTemplates',
  async (body) =>
    await AsyncInstance.post(`reminder-template`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

export const ApptConfirmationTemplatesDelete = createAsyncThunk(
  'patientSetting/ApptConfirmationTemplatesDelete',
  async (id) =>
    await apiInstance
      .get(`delete-reminder-template/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const AppointmentSettings = createAsyncThunk(
  'patientSetting/AppointmentSettings',
  async (body) =>
    await AsyncInstance.post(`appointment-settings`, body)
      .then((response) => response)
      .catch((error) => error.response)
);
export const AddAppointmentSettings = createAsyncThunk(
  'patientSetting/AddAppointmentSettings',
  async (body) =>
    await AsyncInstance.post(`add-appointment-settings`, body)
      .then((response) => response)
      .catch((error) => error.response)
);
export const UpdateAppointmentSettings = createAsyncThunk(
  'patientSetting/UpdateAppointmentSettings',
  async ({ id, body }) =>
    await AsyncInstance.post(`update-appointment-settings/${id}`, body)
      .then((response) => response)
      .catch((error) => error.response)
);
export const PositionAppointmentSettings = createAsyncThunk(
  'patientSetting/PositionAppointmentSettings',
  async (body) =>
    await AsyncInstance.post(`position-appointment-settings`, body)
      .then((response) => response)
      .catch((error) => error.response)
);
export const ViewAppointmentSettings = createAsyncThunk(
  'patientSetting/ViewAppointmentSettings',
  async (id) =>
    await AsyncInstance.get(`view-appointment-settings/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);
