import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';

export const GetPendingBulkApts = createAsyncThunk('apptClass/GetPendingBulkApts', async (body) => {
  let result = await AsyncInstance.post(`pending-bulk-appointment`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
