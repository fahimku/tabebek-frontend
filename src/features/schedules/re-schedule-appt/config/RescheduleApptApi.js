import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

// services Main

export const ViewApptInReSchdle = createAsyncThunk('rescheduleappt/ViewApptInReSchdle', async (id) => {
  let result = await AsyncInstance.get(`appt-calendar-view/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetReScheduleApptStaff = createAsyncThunk('rescheduleappt/GetReScheduleApptStaff', async () => {
  let result = await AsyncInstance.get(`calendar-practitioner`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetReScheduleApptStaffSp = createAsyncThunk('rescheduleappt/GetReScheduleApptStaffSp', async (body) => {
  let result = await AsyncInstance.post(`calendar-practitioner-speciality`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetReSStaffRoster = createAsyncThunk('rescheduleappt/GetReSStaffRoster', async (body) => {
  let result = await AsyncInstance.post(`calendar-practitioner-roster`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AddRescheduleAppt = createAsyncThunk('rescheduleappt/AddRescheduleAppt', async (body) => {
  let result = await AsyncInstance.post(`reschedule-appointment`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
