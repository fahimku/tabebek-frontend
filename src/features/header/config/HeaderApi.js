import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from '../../../config/AsyncAxiosInstance';
import apiInstance from '../../../config/AxiosInstance';

export const GetUserProfile = createAsyncThunk('header/GetUserProfile', async () => {
  let result = await apiInstance
    .get(`userprofile`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const ChangeBusinessUnit = createAsyncThunk('header/ChangeBusinessUnit', async (id) => {
  let result = await apiInstance
    .get(`change-business-unit/${id}`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const GetLogedinBusinessUnits = createAsyncThunk('header/GetLogedinBusinessUnits', async (id) => {
  let result = await AsyncInstance.get(`user-business-unit/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ChangePassword = createAsyncThunk('header/ChangePassword', async (body) => {
  let result = await apiInstance
    .post(`change-password`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ResetState = createAsyncThunk('header/ResetState', async () => {
  let result = {
    status: 200,
  };

  return result;
});

export const UserNotificationList = createAsyncThunk('header/UserNotificationList', async (id) => {
  let result = await AsyncInstance.get(`user-notification-count/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ReadNotifications = createAsyncThunk('header/ReadNotifications', async (id) => {
  let result = await AsyncInstance.get(`read-user-notification/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
