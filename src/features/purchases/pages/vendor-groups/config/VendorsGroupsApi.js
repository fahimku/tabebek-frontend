import { createAsyncThunk } from '@reduxjs/toolkit';
import apiInstance from 'src/config/AxiosInstance';

// approval summary
export const GetVendors = createAsyncThunk(
  'vendorsGroups/GetVendors',
  async () =>
    await apiInstance
      .get(`purchase-vendor-group`)
      .then((response) => response)
      .catch((error) => error.response)
);
export const GetParentVendorGroups = createAsyncThunk(
  'vendorsGroups/GetParentVendorGroups',
  async () =>
    await apiInstance
      .get(`parent-purchase-vendor-group`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const AddVendorGroup = createAsyncThunk(
  'vendorsGroups/AddVendorGroup',
  async (body) =>
    await apiInstance
      .post(`add-purchase-vendor-group`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

export const UpdateVendorGroup = createAsyncThunk('vendorsGroups/UpdateVendorGroup', async (obj) => {
  return await apiInstance
    .post(`update-purchase-vendor-group/${obj?.id}`, obj?.body)
    .then((response) => response)
    .catch((error) => error.response);
});

export const GetSingleVendorGroup = createAsyncThunk(
  'vendorsGroups/GetSingleVendorGroup',
  async (id) =>
    await apiInstance
      .get(`show-purchase-vendor-group/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const DeleteSingleVendorGroup = createAsyncThunk(
  'vendorsGroups/DeleteSingleVendorGroup',
  async (id) =>
    await apiInstance
      .get(`delete-purchase-vendor-group/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);
