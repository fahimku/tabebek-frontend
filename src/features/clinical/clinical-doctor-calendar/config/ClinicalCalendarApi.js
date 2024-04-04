import { createAsyncThunk } from '@reduxjs/toolkit';
import apiInstance from 'src/config/AxiosInstance';

export const CreateAptClinicCalendar = createAsyncThunk(
  'clinicCalendar/CreateAptClinicCalendar',
  async (date) =>
    await apiInstance
      .get(`appointment-common-api/${date}`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const ClinicAppts = createAsyncThunk(
  'clinicCalendar/ClinicAppts',
  async (body) =>
    await apiInstance
      .post(`appointment-calendar`, body)
      .then((response) => response)
      .catch((error) => error.response)
);
