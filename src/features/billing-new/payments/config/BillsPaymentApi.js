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

export const GetDraftSOPayment = createAsyncThunk('billspayment/GetDraftSOPayment', async (id) => {
  let result = await apiInstance
    .get(`draft-service-order-receipt/${id}`)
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

export const ServiceOrderPaymentUpdateDraft = createAsyncThunk(
  'billspayment/ServiceOrderPaymentUpdateDraft',
  async (body) => {
    let result = await apiInstance
      .post(`update-service-order-receipt/${body?.id}`, body?.obj)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
);

export const ServiceOrderPaymentApprove = createAsyncThunk('billspayment/ServiceOrderPaymentApprove', async (body) => {
  let result = await apiInstance
    .post(`approve-service-order-receipt/${body?.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ServiceOrderPaymentCancel = createAsyncThunk('billspayment/ServiceOrderPaymentCancel', async (body) => {
  let result = await apiInstance
    .post(`cancel-service-order-receipt/${body?.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ServiceOrderPaymentDelete = createAsyncThunk('billspayment/ServiceOrderPaymentDelete', async (body) => {
  let result = await apiInstance
    .post(`delete-service-order-receipt/${body?.id}`, body?.obj)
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
  let result = await AsyncInstance.get(`accounts-receivable-child-chart-account`)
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
