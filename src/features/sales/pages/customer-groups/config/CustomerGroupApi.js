import { createAsyncThunk } from '@reduxjs/toolkit';
import apiInstance from '../../../../../config/AxiosInstance';

export const GetPTs = createAsyncThunk('customerGroups/GetPTs', async () => {
  let result = await apiInstance
    .get(`get-business-unit-payment-terms`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ChangeCustomerStatus = createAsyncThunk('customerGroups/ChangeCustomerStatus', async (id) => {
  let result = await apiInstance
    .get(`change-customer-status/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetCustomerGroups = createAsyncThunk('customerGroups/GetCustomerGroups', async (body) => {
  let result = await apiInstance
    .get(`customer-groups`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AddCustomerGroup = createAsyncThunk('customerGroups/AddCustomerGroup', async (body) => {
  let result = await apiInstance
    .post(`add-customer-groups`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetParentCustomerGroups = createAsyncThunk('customerGroups/GetParentCustomerGroups', async (id) => {
  let result = await apiInstance
    .get(`parent-customer-groups`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const ViewCustomer = createAsyncThunk('customerGroups/ViewCustomer', async (id) => {
  let result = await apiInstance
    .get(`view-customer/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateCustomerGroups = createAsyncThunk('customerGroups/UpdateCustomerGroups', async ({ id, ...body }) => {
  let result = await apiInstance
    .post(`update-customer-groups/${id}`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DeleteCustomerGroups = createAsyncThunk('customerGroups/DeleteCustomerGroups', async (id) => {
  let result = await apiInstance
    .get(`delete-customer-groups/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
