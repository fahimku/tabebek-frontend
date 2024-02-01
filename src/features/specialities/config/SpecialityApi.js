import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';

export const ServiceType = createAsyncThunk('speciality/ServiceType', async () => {
  let result = await AsyncInstance.get(`service-type`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
