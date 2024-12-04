import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';
export const GetSalesOrders = createAsyncThunk('salesorder/GetSalesOrder', async (body) => {
  let result = await AsyncInstance.post(`service-orders`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const OpeningSalesBalanceApi = createAsyncThunk('salesorder/OpeningSalesBalanceApi', async (body) => {
  let result = await apiInstance
    .post(`manage-opening-balance`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const serviceOrderExport = createAsyncThunk('salesorder/salesOrderExport', async (body) => {
  let result = await AsyncInstance.post(`service-order-export`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
