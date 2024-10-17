import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

// approval summary
export const CreateApptConfirmationTemplate = createAsyncThunk(
  'communicationsEmailSetting/CreateApptConfirmationTemplate',
  async (body) =>
    await apiInstance
      .post(`create-reminder-template`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

export const UpdateApptConfirmationTemplate = createAsyncThunk(
  'communicationsEmailSetting/UpdateApptConfirmationTemplate',
  async (body) =>
    await apiInstance
      .post(`update-reminder-template/${body?.id}`, body?.obj)
      .then((response) => response)
      .catch((error) => error.response)
);

export const GetApptConfirmationTemplates = createAsyncThunk(
  'communicationsEmailSetting/GetApptConfirmationTemplates',
  async (body) =>
    await AsyncInstance.post(`reminder-template`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

export const ApptConfirmationTemplatesDelete = createAsyncThunk(
  'communicationsEmailSetting/ApptConfirmationTemplatesDelete',
  async (id) =>
    await apiInstance
      .get(`delete-reminder-template/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const AppointmentSettings = createAsyncThunk(
  'communicationsEmailSetting/AppointmentSettings',
  async (body) =>
    await AsyncInstance.post(`appointment-settings`, body)
      .then((response) => response)
      .catch((error) => error.response)
);
export const AddAppointmentSettings = createAsyncThunk(
  'communicationsEmailSetting/AddAppointmentSettings',
  async (body) =>
    await AsyncInstance.post(`add-appointment-settings`, body)
      .then((response) => response)
      .catch((error) => error.response)
);
export const UpdateAppointmentSettings = createAsyncThunk(
  'communicationsEmailSetting/UpdateAppointmentSettings',
  async ({ id, body }) =>
    await AsyncInstance.post(`update-appointment-settings/${id}`, body)
      .then((response) => response)
      .catch((error) => error.response)
);
export const PositionAppointmentSettings = createAsyncThunk(
  'communicationsEmailSetting/PositionAppointmentSettings',
  async (body) =>
    await AsyncInstance.post(`position-appointment-settings`, body)
      .then((response) => response)
      .catch((error) => error.response)
);
export const ViewAppointmentSettings = createAsyncThunk(
  'communicationsEmailSetting/ViewAppointmentSettings',
  async (id) =>
    await AsyncInstance.get(`view-appointment-settings/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);
