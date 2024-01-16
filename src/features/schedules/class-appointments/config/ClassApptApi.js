import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from '../../../../../config/AsyncAxiosInstance';
import apiInstance from '../../../../../config/AxiosInstance';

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