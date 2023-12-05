import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

// create performa Apis

export const CreateDirectInvoice = createAsyncThunk('directInvoice/CreateDirectInvoice', async (body) => {
  let result = await apiInstance
    .post(`create-tax-invoice`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ApproveDirectInvoice = createAsyncThunk('directInvoice/ApproveDirectInvoice', async (body) => {
  let result = await apiInstance
    .post(`approbate-invoice`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const SingleDirectInvoiceView = createAsyncThunk('directInvoice/SingleDirectInvoiceView', async (id) => {
  let result = await AsyncInstance.get(`appear-invoice/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
