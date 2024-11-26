import { createAsyncThunk } from '@reduxjs/toolkit';
// import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';
import AsyncInstance from 'src/config/AsyncAxiosInstance';

export const GetClassifications = createAsyncThunk('chat/GetClassifications', async () => {
  let result = await apiInstance
    .get(`inventory-classification`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
