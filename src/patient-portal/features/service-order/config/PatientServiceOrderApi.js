import { createAsyncThunk } from '@reduxjs/toolkit';
import patientApiInstance from 'src/config/PatientAxiosInstance';
import patientAsyncInstance from 'src/config/PatientAsyncAxiosInstance';

export const GetServiceOrders = createAsyncThunk('PatientServiceOrder/GetServiceOrders', async (body) => {
  let result = await patientApiInstance
    .post(`service-orders`, body)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});
export const ExportServiceOrder = createAsyncThunk('PatientServiceOrder/ExportServiceOrder', async (body) => {
  let result = await patientAsyncInstance
    .post(`export-service-order`, body)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});
export const PrintMultiInvoice = createAsyncThunk('PatientServiceOrder/PrintMultiInvoice', async (body) => {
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
export const ViewReceipt = createAsyncThunk('PatientServiceOrder/ViewReceipt', async (id) => {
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

export const ViewSoReceipt = createAsyncThunk('PatientServiceOrder/ViewSoReceipt', async (id) => {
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
export const ViewPayReceipt = createAsyncThunk('PatientServiceOrder/ViewPayReceipt', async (id) => {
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
