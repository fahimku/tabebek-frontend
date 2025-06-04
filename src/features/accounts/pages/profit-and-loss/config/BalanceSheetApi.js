import { createAsyncThunk } from '@reduxjs/toolkit';
import apiInstance from 'src/config/AxiosInstance';

export const GetBalanceSheetData = createAsyncThunk('balancesheet/GetBalanceSheetData', async (body) => {
  let result = await apiInstance
    .post(`profit-loss-report`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
