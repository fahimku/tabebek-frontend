import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

// invoice Apis

export const DraftTaxInvoice = createAsyncThunk('salesCreditNote/DraftTaxInvoice', async (body) => {
  let result = await apiInstance
    .post(`draft-tax-invoice`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ViewTaxInvoice = createAsyncThunk('salesCreditNote/ViewTaxInvoice', async (id) => {
  let result = await apiInstance
    .get(`view-draft-tax-invoice/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateTaxInvoice = createAsyncThunk('salesCreditNote/UpdateTaxInvoice', async (body) => {
  let result = await apiInstance
    .post(`update-tax-invoice/${body?.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ApproveTaxInvoice = createAsyncThunk('salesCreditNote/ApproveTaxInvoice', async (body) => {
  let result = await apiInstance
    .post(`approve-tax-invoice/${body?.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ViewApprovedTaxInvoice = createAsyncThunk('salesCreditNote/ViewApprovedTaxInvoice', async (id) => {
  let result = await apiInstance
    .get(`view-approve-tax-invoice/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetBUInsServices = createAsyncThunk('salesCreditNote/GetBUInsServices', async (body) => {
  let result = await apiInstance
    .post(`branch-insuarnce-service`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
