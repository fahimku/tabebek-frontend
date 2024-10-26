import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

// approval summary
export const GetNotificationList = createAsyncThunk(
  'notificationsSettings/getNotificationList',
  async (body) =>
    await apiInstance
      .post(`notification-list`, body)
      .then((response) => response)
      .catch((error) => error.response)
);
export const getBusinessUnits = createAsyncThunk('notificationsSettings/GetBusinessUnits', async (id) => {
  let result = await AsyncInstance.get(`user-business-unit/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const AddNotification = createAsyncThunk(
  'notificationsSettings/AddNotification',
  async (body) =>
    await apiInstance
      .post(`add-notification`, body)
      .then((response) => response)
      .catch((error) => error.response)
);
export const UpdateNotification = createAsyncThunk(
  'notificationsSettings/UpdateNotification',
  async ({ id, body }) =>
    await apiInstance
      .post(`update-notification/${id}`, body)
      .then((response) => response)
      .catch((error) => error.response)
);
export const GetBranchUsers = createAsyncThunk(
  'notificationsSettings/GetBranchUsers',
  async (id) =>
    await apiInstance
      .get(`branch-user/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);
