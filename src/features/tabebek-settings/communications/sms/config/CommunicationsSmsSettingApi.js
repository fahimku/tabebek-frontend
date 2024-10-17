import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

// approval summary
export const CreateApptConfirmationTemplate = createAsyncThunk(
  'communicationsSmsSetting/CreateApptConfirmationTemplate',
  async (body) =>
    await apiInstance
      .post(`create-reminder-template`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

export const UpdateApptConfirmationTemplate = createAsyncThunk(
  'communicationsSmsSetting/UpdateApptConfirmationTemplate',
  async (body) =>
    await apiInstance
      .post(`update-reminder-template/${body?.id}`, body?.obj)
      .then((response) => response)
      .catch((error) => error.response)
);

export const GetApptConfirmationTemplates = createAsyncThunk(
  'communicationsSmsSetting/GetApptConfirmationTemplates',
  async (body) =>
    await AsyncInstance.post(`reminder-template`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

export const ApptConfirmationTemplatesDelete = createAsyncThunk(
  'communicationsSmsSetting/ApptConfirmationTemplatesDelete',
  async (id) =>
    await apiInstance
      .get(`delete-reminder-template/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const AppointmentSettings = createAsyncThunk(
  'communicationsSmsSetting/AppointmentSettings',
  async (body) =>
    await AsyncInstance.post(`appointment-settings`, body)
      .then((response) => response)
      .catch((error) => error.response)
);
export const AddAppointmentSettings = createAsyncThunk(
  'communicationsSmsSetting/AddAppointmentSettings',
  async (body) =>
    await AsyncInstance.post(`add-appointment-settings`, body)
      .then((response) => response)
      .catch((error) => error.response)
);
export const UpdateAppointmentSettings = createAsyncThunk(
  'communicationsSmsSetting/UpdateAppointmentSettings',
  async ({ id, body }) =>
    await AsyncInstance.post(`update-appointment-settings/${id}`, body)
      .then((response) => response)
      .catch((error) => error.response)
);
export const PositionAppointmentSettings = createAsyncThunk(
  'communicationsSmsSetting/PositionAppointmentSettings',
  async (body) =>
    await AsyncInstance.post(`position-appointment-settings`, body)
      .then((response) => response)
      .catch((error) => error.response)
);
export const ViewAppointmentSettings = createAsyncThunk(
  'communicationsSmsSetting/ViewAppointmentSettings',
  async (id) =>
    await AsyncInstance.get(`view-appointment-settings/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);
