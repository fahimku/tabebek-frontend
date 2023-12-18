import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

// approval summary
export const CreateApptConfirmationTemplate = createAsyncThunk(
  'apptsettings/CreateApptConfirmationTemplate',
  async (body) =>
    await apiInstance
      .post(`create-reminder-template`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

export const UpdateApptConfirmationTemplate = createAsyncThunk(
  'apptsettings/UpdateApptConfirmationTemplate',
  async (body) =>
    await apiInstance
      .post(`update-reminder-template/${body?.id}`, body?.obj)
      .then((response) => response)
      .catch((error) => error.response)
);

export const GetApptConfirmationTemplates = createAsyncThunk(
  'apptsettings/GetApptConfirmationTemplates',
  async (body) =>
    await AsyncInstance.post(`reminder-template`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

export const ApptConfirmationTemplatesDelete = createAsyncThunk(
  'apptsettings/ApptConfirmationTemplatesDelete',
  async (id) =>
    await apiInstance
      .get(`delete-reminder-template/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);
