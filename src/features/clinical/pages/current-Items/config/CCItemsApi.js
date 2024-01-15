import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

export const GetClinicalCurrItems = createAsyncThunk('clinicalcurrentitems/GetClinicalCurrItems', async (body) => {
  let result = await AsyncInstance.post(`appointment-delivery-note`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
