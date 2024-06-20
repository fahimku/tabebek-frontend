import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

// service orders Apis

export const GetSOInsuranceCustomers = createAsyncThunk('SOInsurance/GetSOInsuranceCustomers', async (id) => {
  let result = await AsyncInstance.get(`patient-insurance/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetSOInsuranceServices = createAsyncThunk('SOInsurance/GetSOInsuranceServices', async (body) => {
  let result = await AsyncInstance.post(`branch-insuarnce-service`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
