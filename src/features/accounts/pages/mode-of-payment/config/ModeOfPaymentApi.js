import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

export const getAccounts = createAsyncThunk(
  'ModeOfPayments/GetAccounts',
  async () =>
    await AsyncInstance.get(`payent-child-chart-account`)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      })
);

export const getBusinessUnits = createAsyncThunk('ModeOfPayments/GetBusinessUnits', async (id) => {
  let result = await AsyncInstance.get(`user-business-unit/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const getPaymentMode = createAsyncThunk('ModeOfPayments/GetPaymentMode', async (id) => {
  let result = await AsyncInstance.get(`payment-mode`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const addPaymentMode = createAsyncThunk('ModeOfPayments/AddPaymentMode', async (body) => {
  let result = await apiInstance
    .post('add-payment-mode', body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const editPaymentMethod = createAsyncThunk('ModeOfPayments/EditPaymentMethod', async (id) => {
  let result = await AsyncInstance.get(`view-payment-mode/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const updatePaymentMethod = createAsyncThunk(
  'ModeOfPayments/UpdatePaymentMethod',
  async ({ id, ...rest }) =>
    await apiInstance
      .post(`update-payment-mode/${id}`, rest)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      })
);

export const deletePaymentMethod = createAsyncThunk('ModeOfPayments/DeletePaymentMethod', async (id) => {
  return await apiInstance
    .get('delete-payment-mode/' + id)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
});

export const GetBranchTax = createAsyncThunk('ModeOfPayments/GetBranchTax', async () => {
  return await AsyncInstance.get('business-unit-tax')
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
});
