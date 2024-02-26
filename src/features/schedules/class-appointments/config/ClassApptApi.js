import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

export const GetSingleClassAppt = createAsyncThunk('classAppt/GetSingleClassAppt', async (id) => {
  console.log(id);
  let result = await apiInstance
    .get(`class-recurring-appointment/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateSingleClassAppt = createAsyncThunk('classAppt/UpdateSingleClassAppt', async (body) => {
  let result = await apiInstance
    .post(`update-class-recurring-appt/${body?.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetAptDoctors = createAsyncThunk(
  'classAppt/GetAptDoctors',
  async (body) =>
    await AsyncInstance.post(`appointment-practitioner-filter`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

export const DeleteClassPatient = createAsyncThunk(
  'classAppt/DeleteClassPatient',
  async (body) =>
    await apiInstance
      .post(`kickout-class-patient`, body)
      .then((response) => response)
      .catch((error) => error.response)
);
