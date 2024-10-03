import { createAsyncThunk } from '@reduxjs/toolkit';
import patientApiInstance from 'src/config/PatientAxiosInstance';
import patientAsyncInstance from 'src/config/PatientAsyncAxiosInstance';

export const GetInvoices = createAsyncThunk('PatientInvoice/GetInvoices', async (body) => {
  let result = await patientApiInstance
    .post(`invoices`, body)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});
export const ExportInvoice = createAsyncThunk('PatientInvoice/ExportInvoice', async (body) => {
  let result = await patientAsyncInstance
    .post(`export-invoice`, body)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});
export const PrintMultiInvoice = createAsyncThunk('PatientInvoice/PrintMultiInvoice', async (body) => {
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
export const PrintInvoice = createAsyncThunk('PatientInvoice/PrintInvoice', async (id) => {
  let result = await patientAsyncInstance
    .get(`print-invoice/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const ViewInvoice = createAsyncThunk('PatientInvoice/ViewInvoice', async (id) => {
  let result = await patientAsyncInstance
    .get(`view-invoice/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const InvoiceConnection = createAsyncThunk('PatientInvoice/InvoiceConnection', async (id) => {
  let result = await patientAsyncInstance
    .get(`invoice-connection/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
