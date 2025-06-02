import { createAsyncThunk } from '@reduxjs/toolkit';
import apiInstance from 'src/config/AxiosInstance';
import AsyncInstance from 'src/config/AsyncAxiosInstance';

export const CreateIntegerationZATCA = createAsyncThunk('patientSettingSlice/CreateIntegerationZATCA', async (body) => {
  await apiInstance
    .post('add-zatca-on-boarding', body)
    .then((response) => response)
    .catch((error) => error.response);
});

export const GetBUUsers = createAsyncThunk('patientSettingSlice/GetBUUsers', async (id) => {
  let result = await AsyncInstance.get(`branch-user/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
