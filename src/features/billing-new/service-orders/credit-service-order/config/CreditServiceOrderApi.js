import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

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
export const CreateCreditServiceOrder = createAsyncThunk(
  'CreditServiceOrder/CreateCreditServiceOrder',
  async (body) => {
    let result = await AsyncInstance.post(`create-service-order`, body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
);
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
export const BranchCreditPackages = createAsyncThunk('CreditServiceOrder/BranchCreditPackages', async (body) => {
  let result = await apiInstance
    .post(`branch-credit-packages`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const branchInsurancePackagesServices = createAsyncThunk(
  'CreditServiceOrder/branchInsurancePackagesServices',
  async (body) => {
    let result = await apiInstance
      .post(`branch-insuarnce-package-services`, body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
);
export const GetCreditSingleServiceOrder = createAsyncThunk(
  'CreditServiceOrder/GetCreditSingleServiceOrder',
  async (id) => {
    let result = await AsyncInstance.get(`draft-service-order/${id}`)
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
