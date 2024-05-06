import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

export const addUserBreaks = createAsyncThunk('BreakTime/addUserBreaks', async (body) => {
  return await apiInstance
    .post(`add-user-breaks`, body)
    .then((response) => response)
    .catch((error) => error.response);
});

export const ViewBreakTime = createAsyncThunk('BreakTime/ViewBreakTime', async (id) => {
  return await apiInstance
    .get(`view-user-breaks/${id}`)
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

export const updateUserBreaks = createAsyncThunk('BreakTime/updateUserBreaks', async (body) => {
  return await apiInstance
    .post(`update-user-breaks/${body?.id}`, body?.obj)
    .then((response) => response)
    .catch((error) => error.response);
});

export const deleteUserBreaks = createAsyncThunk('BreakTime/deleteUserBreaks', async (id) => {
  return await apiInstance
    .get(`delete-user-breaks/${id}`)
    .then((response) => response)
    .catch((error) => error.response);
});

export const GetBreakSp = createAsyncThunk('BreakTime/GetBreakSp', async (body) => {
  return await AsyncInstance.post(`calendar-practitioner-speciality`, body)
    .then((response) => response)
    .catch((error) => error.response);
});

export const UserBookTime = createAsyncThunk('BreakTime/UserBookTime', async (body) => {
  return await AsyncInstance.post(`user-book-time`, body)
    .then((response) => response)
    .catch((error) => error.response);
});
