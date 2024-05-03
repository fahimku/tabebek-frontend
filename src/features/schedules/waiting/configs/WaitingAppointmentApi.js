import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

// services Main

export const apptWaitingList = createAsyncThunk(
  'waitingAppointments/apptWaitingList',
  async (body) =>
    await AsyncInstance
      .post(`appt-waiting-list`, body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      })
);
export const filterClassRecurringAppt = createAsyncThunk(
  'waitingAppointments/filterClassRecurringAppt',
  async (body) =>
    await AsyncInstance
      .post(`filter-class-recurring-appt`, body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      })
);


export const addApptWaiting = createAsyncThunk(
  'waitingAppointments/addApptWaiting',
  async (body) =>
    await apiInstance
      .post(`add-appt-waiting`, body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      })
);

export const updateApptWaiting = createAsyncThunk(
  'waitingAppointments/updateApptWaiting',
  async ({ id, ...body }) =>
    await apiInstance
      .post(`update-appt-waiting/${id}`, body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      })
);

export const deleteApptWaiting = createAsyncThunk(
  'waitingAppointments/deleteApptWaiting',
  async (id) =>
    await apiInstance
      .get(`/delete-appt-waiting/${id}`)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      })
);
