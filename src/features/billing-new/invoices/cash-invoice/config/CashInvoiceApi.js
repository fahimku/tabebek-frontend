import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

// invoice Apis

export const GetServiceOrderInvData = createAsyncThunk('cashInvoice/GetServiceOrderInvData', async (body) => {
  let result = await apiInstance
    .post(`/service-order-invoice-create`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const CreateCashInvoice = createAsyncThunk('cashInvoice/CreateCashInvoice', async (body) => {
  let result = await apiInstance
    .post(`/create-invoice`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateDraftCashInvoice = createAsyncThunk('cashInvoice/UpdateDraftCashInvoice', async (body) => {
  let result = await apiInstance
    .post(`/rephrase-invoice/${body?.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ApproveDraftCashInvoice = createAsyncThunk('cashInvoice/ApproveDraftCashInvoice', async (body) => {
  let result = await apiInstance
    .post(`/approve-invoice/${body?.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AppearDraftInv = createAsyncThunk('cashInvoice/AppearDraftInv', async (id) => {
  let result = await AsyncInstance.get(`appear-cash-invoice/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetCIAdvancePayments = createAsyncThunk('cashInvoice/GetCIAdvancePayments', async (body) => {
  let result = await AsyncInstance.post(`unallocate-receipt`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const InvDeliveryNotesItems = createAsyncThunk('cashInvoice/InvDeliveryNotesItems', async (body) => {
  let result = await apiInstance
    .post(`service-orders-delivery-note`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
