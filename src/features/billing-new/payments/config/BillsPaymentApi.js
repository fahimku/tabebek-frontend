import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

export const GetSingeSOPayment = createAsyncThunk('billspayment/GetSingeSOPayment', async (id) => {
  let result = await apiInstance
    .get(`service-order-payment/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ServiceOrderPaymentDraft = createAsyncThunk('billspayment/ServiceOrderPaymentDraft', async (body) => {
  let result = await apiInstance
    .post(`service-order-receipt-draft`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const BranchPaymentModes = createAsyncThunk('billspayment/BranchPaymentModes', async (id) => {
  let result = await AsyncInstance.get(`branch-payment-mode/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetPaymentChartAccounts = createAsyncThunk('billspayment/GetPaymentChartAccounts', async () => {
  let result = await AsyncInstance.get(`payent-child-chart-account`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetPaymentChildChartAccounts = createAsyncThunk('billspayment/GetPaymentChildChartAccounts', async () => {
  let result = await AsyncInstance.get(`child-chart-account`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetServiceOrderPaymentHistory = createAsyncThunk(
  'billspayment/GetServiceOrderPaymentHistory',
  async (id) => {
    let result = await apiInstance
      .get(`service-order-payment-history/${id}`)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
);
