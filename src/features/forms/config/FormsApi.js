import { createAsyncThunk } from '@reduxjs/toolkit';
import apiInstance from '../../../config/AxiosInstance';
import AsyncInstance from 'src/config/AsyncAxiosInstance';

export const CreateAptClinicNote = createAsyncThunk(
  'customForms/CreateAptClinicNote',
  async (body) =>
    await apiInstance
      .post(`create-appointment-clinic-note`, body)
      .then((response) => response)
      .catch((error) => error.response)
);
