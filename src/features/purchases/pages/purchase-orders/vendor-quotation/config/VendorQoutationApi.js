import { createAsyncThunk } from '@reduxjs/toolkit';
import apiInstance from 'src/config/AxiosInstance';

export const GetAllVendors = createAsyncThunk('vendorQoutation/GetAllVendors', async (body) => {
  let result = await apiInstance
    .post('filter-purchase-vendor', body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const GetAllVendorQoutationsList = createAsyncThunk('vendorQoutation/GetAllVendorQoutationsList', async (body) => {
  let result = await apiInstance
    .post('vendor-quotation', body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

