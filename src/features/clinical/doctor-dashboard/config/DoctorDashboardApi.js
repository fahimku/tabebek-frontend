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

export const GetDoctorDashboardWeekMonthCount = createAsyncThunk(
  'doctorDashboard/GetDoctorDashboardWeekMonthCount',
  async (body) => {
    let result = await apiInstance
      .post(`doctor-dashboard-weekMonth-count`, body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });
    return result;
  }
);

export const GetDoctorDashboardAppt = createAsyncThunk('doctorDashboard/GetDoctorDashboardAppt', async (body) => {
  let result = await apiInstance
    .post(`doctor-dashboard-appt-overview`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});
