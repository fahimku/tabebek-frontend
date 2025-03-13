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
export const FilterChiefComplaint = createAsyncThunk('SOInsurance/FilterChiefComplaint', async (body) => {
  let result = await AsyncInstance.post(`filter-chief-complaint`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetSOInsurancePackages = createAsyncThunk('SOInsurance/GetSOInsurancePackages', async (body) => {
  let result = await AsyncInstance.post(`branch-insuarnce-packages`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetSOInsPkgServices = createAsyncThunk('SOInsurance/GetSOInsPkgServices', async (body) => {
  let result = await AsyncInstance.post(`branch-insuarnce-package-services`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const CreateInsSO = createAsyncThunk('SOInsurance/CreateInsSO', async (body) => {
  let result = await AsyncInstance.post(`create-service-order`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetInsServiceOrder = createAsyncThunk('SOInsurance/GetInsServiceOrder', async (id) => {
  let result = await AsyncInstance.get(`draft-service-order/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateInsSO = createAsyncThunk('SOInsurance/UpdateInsSO', async (body) => {
  let result = await AsyncInstance.post(`update-service-order/${body.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const InsSoView = createAsyncThunk('SOInsurance/InsSoView', async (id) => {
  let result = await AsyncInstance.get(`approve-service-order/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
