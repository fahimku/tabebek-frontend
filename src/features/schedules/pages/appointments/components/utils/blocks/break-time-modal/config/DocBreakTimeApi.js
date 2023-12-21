import { createAsyncThunk } from '@reduxjs/toolkit';
import apiInstance from 'src/config/AxiosInstance';

export const GetDocBreakTime = createAsyncThunk('docBreakTime/GetDocBreakTime', async (body) => {
  return await apiInstance
    .post(`user-temp-break`, body)
    .then((response) => response)
    .catch((error) => error.response);
});

export const AddDocBreakTime = createAsyncThunk('docBreakTime/AddDocBreakTime', async (body) => {
  return await apiInstance
    .post(`add-user-temp-break`, body)
    .then((response) => response)
    .catch((error) => error.response);
});

export const UpdateBreakTime = createAsyncThunk('docBreakTime/UpdateBreakTime', async (body) => {
  return await apiInstance
    .post(`update-user-temp-break/${body?.id}`, body?.obj)
    .then((response) => response)
    .catch((error) => error.response);
});

export const DeleteDocBreakTime = createAsyncThunk('docBreakTime/DeleteDocBreakTime', async (id) => {
  return await apiInstance
    .get(`delete-user-temp-break/${id}`)
    .then((response) => response)
    .catch((error) => error.response);
});
