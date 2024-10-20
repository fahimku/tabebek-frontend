import { createAsyncThunk } from '@reduxjs/toolkit';
import patientApiInstance from 'src/config/PatientAxiosInstance';
import patientAsyncInstance from 'src/config/PatientAsyncAxiosInstance';

export const GetReceipts = createAsyncThunk('PatientPayment/GetReceipts', async (body) => {
  let result = await patientApiInstance
    .post(`receipts`, body)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});
export const ExportReceipt = createAsyncThunk('PatientPayment/ExportReceipt', async (body) => {
  let result = await patientAsyncInstance
    .post(`export-receipt`, body)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});
export const PrintMultiInvoice = createAsyncThunk('PatientPayment/PrintMultiInvoice', async (body) => {
  let result = await patientAsyncInstance
    .post(`print-multi-invoice`, body)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});
export const ViewReceipt = createAsyncThunk('PatientPayment/ViewReceipt', async (id) => {
  let result = await patientAsyncInstance
    .get(`view-receipt/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ViewSoReceipt = createAsyncThunk('PatientPayment/ViewSoReceipt', async (id) => {
  let result = await patientAsyncInstance
    .get(`view-so-receipt/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const ViewPayReceipt = createAsyncThunk('PatientPayment/ViewPayReceipt', async (id) => {
  let result = await patientAsyncInstance
    .get(`view-pay-receipt/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
