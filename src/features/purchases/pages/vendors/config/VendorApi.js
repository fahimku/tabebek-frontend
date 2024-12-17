import { createAsyncThunk } from '@reduxjs/toolkit';
import apiInstance from 'src/config/AxiosInstance';

// approval summary
export const GetVendors = createAsyncThunk(
  'vendors/GetVendors',
  async (body) =>
    await apiInstance
      .post(`purchase-vendor-list`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

export const AddVendors = createAsyncThunk(
  'vendors/AddVendors',
  async (body) =>
    await apiInstance
      .post(`purchase-vendor-add`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

export const UpdateVendors = createAsyncThunk('vendors/UpdateVendors', async (obj) => {
  return await apiInstance
    .post(`purchase-vendor-update/${obj?.id}`, obj?.body)
    .then((response) => response)
    .catch((error) => error.response);
});

export const SearchPurchaseVendorGroup = createAsyncThunk(
  'vendors/SearchPurchaseVendorGroup',
  async () =>
    await apiInstance
      .get(`search-purchase-vendor-group`)
      .then((response) => response)
      .catch((error) => error.response)
);
export const GetSingleVendor = createAsyncThunk(
  'vendors/GetSingleVendor',
  async (id) =>
    await apiInstance
      .get(`purchase-vendor-view/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const DeleteSingleVendor = createAsyncThunk(
  'vendors/DeleteSingleVendor',
  async (id) =>
    await apiInstance
      .get(`purchase-vendor-delete/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);
