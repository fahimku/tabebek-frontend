import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

export const GetCancelationSetting = createAsyncThunk('generalSettings/GetCancelationSetting', async (section) => {
  const formData = new FormData();
  formData.append('section', section);

  return await apiInstance
    .post(`get-cancelation-setting`, formData)
    .then((response) => response)
    .catch((error) => error.response);
});

export const AddCancelationSetting = createAsyncThunk('generalSettings/AddCancelationSetting', async (body) => {
  return await apiInstance
    .post(`add-cancelation-setting`, body)
    .then((response) => response)
    .catch((error) => error.response);
});
export const CancelationDropdown = createAsyncThunk('generalSettings/CancelationDropdown', async (body) => {
  return await AsyncInstance.post(`cancelation-dropdown`, body)
    .then((response) => response)
    .catch((error) => error.response);
});
export const UpdateCancelationSetting = createAsyncThunk(
  'generalSettings/AddCancelationSetting',
  async ({ id, ...body }) => {
    return await apiInstance
      .post(`update-cancelation-setting/${id}`, body)
      .then((response) => response)
      .catch((error) => error.response);
  }
);

export const ChangeCancelationPosition = createAsyncThunk('generalSettings/ChangeCancelationPosition', async (body) => {
  return await apiInstance
    .post(`cancelation-position-setting`, body)
    .then((response) => response)
    .catch((error) => error.response);
});
