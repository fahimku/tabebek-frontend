import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

// invoice Apis
export const SalesReturnsCustomers = createAsyncThunk('salesReturns/SalesReturnsCustomers', async () => {
  let result = await AsyncInstance.get(`invoice-paid-company`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const GetSalesReturns = createAsyncThunk('salesReturns/GetSalesReturns', async (body) => {
  let result = await AsyncInstance.post(`receipts`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
