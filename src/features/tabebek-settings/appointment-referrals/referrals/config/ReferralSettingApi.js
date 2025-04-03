import { createAsyncThunk } from '@reduxjs/toolkit';
import { apiInstance } from './../../../../../config/AxiosInstance';
import AsyncInstance from 'src/config/AsyncAxiosInstance';

export const AddReferralSetting = createAsyncThunk('referralSetting/AddReferralSetting', async (body) => {
  let result = await apiInstance
    .post('add-referral-setting', body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const GetReferralSettings = createAsyncThunk('referralSetting/GetReferralSettings', async () => {
  let result = await apiInstance
    .get('referral-settings')
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const ViewReferralSettings = createAsyncThunk('referralSetting/ViewReferralSettings', async (id) => {
  let result = await apiInstance
    .get(`view-referral-setting/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const UpdateReferralSetting = createAsyncThunk('referralSetting/UpdateReferralSetting', async (body) => {
  let result = await apiInstance
    .post(`update-referral-setting/${body?.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const DeleteReferralSetting = createAsyncThunk('referralSetting/DeleteReferralSetting', async (id) => {
  let result = await apiInstance
    .get(`delete-referral-setting/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const SearchReferral = createAsyncThunk('referralSetting/SearchReferral', async (id) => {
  let result = await AsyncInstance.get(`search-referral-setting`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const GetAllServices = createAsyncThunk('referralSetting/GetAllServices', async (body) => {
  let result = await apiInstance
    .post(`global-services`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const GetAllPackages = createAsyncThunk('referralSetting/GetAllPackages', async (body) => {
  let result = await apiInstance
    .post(`global-package`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const AddPackage = createAsyncThunk('referralSetting/AddPackage', async (id) => {
  let result = await apiInstance
    .get(`view-global-package/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});
