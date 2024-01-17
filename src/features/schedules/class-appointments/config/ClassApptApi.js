import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

export const GetBusinessUnitStaff = createAsyncThunk('classAppt/GetBusinessUnitStaff', async (body) => {
  let result = await AsyncInstance.post(`business-unit-staff`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetSingleClassAppt = createAsyncThunk('classAppt/GetSingleClassAppt', async (id) => {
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
