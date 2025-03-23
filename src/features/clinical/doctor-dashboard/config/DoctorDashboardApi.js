import { createAsyncThunk } from '@reduxjs/toolkit';
import apiInstance from 'src/config/AxiosInstance';

export const GetDoctorDashboardOverview = createAsyncThunk(
  'doctorDashboard/GetDoctorDashboardOverview',
  async (body) => {
    let result = await apiInstance
      .post(`doctor-dashboard`, body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });
    return result;
  }
);
