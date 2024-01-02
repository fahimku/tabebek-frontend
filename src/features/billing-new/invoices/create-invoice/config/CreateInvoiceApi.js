import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

// create performa Apis

export const CreateSOInvoice = createAsyncThunk('createinvoice/CreateSOInvoice', async (body) => {
  let result = await AsyncInstance.post(`service-order-invoice-create`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetInvoiceServicesTable = createAsyncThunk('createinvoice/GetInvoiceServicesTable', async (body) => {
  let result = await AsyncInstance.post(`appointment-services`, body)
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
