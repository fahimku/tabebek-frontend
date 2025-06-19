import { createAsyncThunk } from '@reduxjs/toolkit';
import apiInstance from 'src/config/AxiosInstance';
import AsyncInstance from 'src/config/AsyncAxiosInstance';

export const GetUserSettings = createAsyncThunk('users/GetUserSettings', async (body) => {
  let result = await apiInstance
    .post(`user-gen-settings`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateUserSettings = createAsyncThunk('users/UpdateUserSettings', async (body) => {
  let result = await apiInstance
    .post(`assign-user-gen-setting`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});