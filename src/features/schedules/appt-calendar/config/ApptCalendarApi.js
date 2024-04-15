import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

export const CalendarStaff = createAsyncThunk('apptCalendar/CalendarStaff', async () => {
  let result = await AsyncInstance.get(`calendar-practitioner`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const CalendarSpStaff = createAsyncThunk('apptCalendar/CalendarSpStaff', async (body) => {
  let result = await AsyncInstance.post(`calendar-practitioner-speciality`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const CalendarPatient = createAsyncThunk('apptCalendar/FindPatient', async (body) => {
  let result = await AsyncInstance.get(`find-patient?search=${body?.text}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
