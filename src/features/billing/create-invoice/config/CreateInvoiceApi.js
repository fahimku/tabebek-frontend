import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

// create performa Apis

export const CreateSOInvoice = createAsyncThunk('createinvoice/CreateSOInvoice', async (id) => {
  let result = await AsyncInstance.get(`create-service-order-invoice/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const CreateInvoiceInOrder = createAsyncThunk('createinvoice/CreateInvoiceInOrder', async (body) => {
  let result = await apiInstance
    .post(`create-invoice`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
