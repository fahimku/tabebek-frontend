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

export const ViewServiceOrder = createAsyncThunk('PatientServiceOrder/ViewServiceOrder', async (id) => {
  let result = await patientAsyncInstance
    .get(`view-service-order/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
}); 
