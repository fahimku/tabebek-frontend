import { createAsyncThunk } from '@reduxjs/toolkit';
import apiInstance from 'src/config/AxiosInstance';

export const CreateIntegerationZATCA = createAsyncThunk(
  'integeration-tabebek/CreateIntegerationZATCA',
  async (body) => {
    await apiInstance
      .post('zatca-on-boarding', body)
      .then((response) => response)
      .catch((error) => error.response);
  }
);
