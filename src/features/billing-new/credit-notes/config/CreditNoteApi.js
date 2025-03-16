import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

export const GetCreditNoteInvData = createAsyncThunk('creditNote/GetCreditNoteInvData', async (id) => {
  let result = await apiInstance
    .get(`/invoice-credit-note/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const CreateCreditNote = createAsyncThunk('creditNote/CreateCreditNote', async (body) => {
  let result = await apiInstance
    .post(`/draft-branch-credit-note`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ViewSingleCreditNote = createAsyncThunk('creditNote/ViewSingleCreditNote', async (id) => {
  let result = await apiInstance
    .get(`/show-branch-credit-note/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateDraftCreditNote = createAsyncThunk('creditNote/UpdateDraftCreditNote', async (body) => {
  let result = await apiInstance
    .post(`/update-branch-credit-note/${body?.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ApproveDraftCreditNote = createAsyncThunk('creditNote/ApproveDraftCreditNote', async (body) => {
  let result = await apiInstance
    .post(`/approve-branch-credit-note/${body?.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ViewApprovedCreditNote = createAsyncThunk('creditNote/ViewApprovedCreditNote', async (id) => {
  let result = await apiInstance
    .get(`/view-invoice/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
