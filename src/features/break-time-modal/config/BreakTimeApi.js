import { createAsyncThunk } from '@reduxjs/toolkit';
import apiInstance from 'src/config/AxiosInstance';

export const addUserBreaks = createAsyncThunk('BreakTime/addUserBreaks', async (body) => {
  return await apiInstance
    .post(`add-user-breaks`, body)
    .then((response) => response)
    .catch((error) => error.response);
});

export const userBreaks = createAsyncThunk('BreakTime/userBreaks', async (body) => {
  return await apiInstance
    .post(`user-breaks`, body)
    .then((response) => response)
    .catch((error) => error.response);
});

export const AddDocBreakTime = createAsyncThunk('BreakTime/AddDocBreakTime', async (body) => {
  return await apiInstance
    .post(`add-user-temp-break`, body)
    .then((response) => response)
    .catch((error) => error.response);
});

export const UpdateBreakTime = createAsyncThunk('BreakTime/UpdateBreakTime', async (body) => {
  return await apiInstance
    .post(`update-user-temp-break/${body?.id}`, body?.obj)
    .then((response) => response)
    .catch((error) => error.response);
});

export const deleteUserBreaks = createAsyncThunk('BreakTime/deleteUserBreaks', async (id) => {
  return await apiInstance
    .get(`delete-user-breaks/${id}`)
    .then((response) => response)
    .catch((error) => error.response);
});
