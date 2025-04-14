import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

// invoice Apis

export const DraftTaxCreditNote = createAsyncThunk('salesCreditNote/DraftTaxCreditNote', async (body) => {
  let result = await apiInstance
    .post(`draft-tax-credit-note`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ViewTaxCreditNote = createAsyncThunk('salesCreditNote/ViewTaxCreditNote', async (id) => {
  let result = await apiInstance
    .get(`show-tax-credit-note/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DraftTaxCNPrint = createAsyncThunk('salesCreditNote/DraftTaxCNPrint', async (id) => {
  let result = await AsyncInstance.get(`show-tax-credit-note/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateTaxCreditNote = createAsyncThunk('salesCreditNote/UpdateTaxCreditNote', async (body) => {
  let result = await apiInstance
    .post(`update-tax-credit-note/${body?.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ApproveTaxCreditNote = createAsyncThunk('salesCreditNote/ApproveTaxCreditNote', async (body) => {
  let result = await apiInstance
    .post(`approve-tax-credit-note/${body?.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ViewApprovedTaxCreditNote = createAsyncThunk('salesCreditNote/ViewApprovedTaxCreditNote', async (id) => {
  let result = await apiInstance
    .get(`view-tax-credit-note/${id}`)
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

export const GetBUTax = createAsyncThunk('salesCreditNote/GetBUTax', async () => {
  let result = await AsyncInstance.get(`business-unit-tax`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
