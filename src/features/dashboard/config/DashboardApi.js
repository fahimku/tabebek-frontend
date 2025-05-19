import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

export const GetDashboardOverview = createAsyncThunk('appointment/GetDashboardOverview', async (body) => {
  let result = await AsyncInstance.post(`dashboard`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ManageApptAtt = createAsyncThunk('appointment/ManageApptAtt', async (body) => {
  let result = await AsyncInstance.post(`manage-appointment-attendance`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const SubmitApptAtt = createAsyncThunk('appointment/SubmitApptAtt', async (body) => {
  let result = await AsyncInstance.post(`submit-appointment-attendance`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ManagePreviousApptAtt = createAsyncThunk('appointment/ManagePreviousApptAtt', async (body) => {
  let result = await AsyncInstance.post(`childspark-get-new-attendance`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const SubmitPreviousApptAtt = createAsyncThunk('appointment/SubmitPreviousApptAtt', async (body) => {
  let result = await AsyncInstance.post(`submit-childspark-get-new-attendance`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
