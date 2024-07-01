import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

// service orders Apis

export const GetSOInsuranceCustomers = createAsyncThunk('CreditServiceOrder/GetSOInsuranceCustomers', async (id) => {
  let result = await AsyncInstance.get(`patient-insurance/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetSOCreditServices = createAsyncThunk('CreditServiceOrder/GetSOCreditServices', async (body) => {
  let result = await AsyncInstance.post(`branch-credit-service`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const CreateServiceOrder = createAsyncThunk('CreditServiceOrder/CreateServiceOrder', async (body) => {
  let result = await AsyncInstance.post(`create-service-order`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const CreditUpdateServiceOrder = createAsyncThunk(
  'CreditServiceOrder/CreditUpdateServiceOrder',
  async (body) => {
    let result = await apiInstance
      .post(`update-service-order/${body.id}`, body?.obj)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
);

export const GetApprovedServiceOrderView = createAsyncThunk(
  'CreditServiceOrder/GetApprovedServiceOrderView',
  async (id) => {
    let result = await AsyncInstance.get(`approve-service-order/${id}`)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
);
