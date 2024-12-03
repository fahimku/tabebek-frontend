import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

export const GetAllNotification = createAsyncThunk('AllNotifications', async (settings) => {
  let result = await AsyncInstance.post('user-notification', settings)
    .then(function (response) {
      console.log(response);
      return response;
    })
    .catch(function (error) {
      return error.response;
    });
  return result;
});
