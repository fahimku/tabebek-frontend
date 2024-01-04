import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

export const AptSpecialities = createAsyncThunk('apptCalendar/AptSpecialities', async (date) => {
  let result = await AsyncInstance.get(`appointment-common-api/${date}`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const GetAptPractitioners = createAsyncThunk('apptCalendar/GetAptPractitioners', async (body) => {
  let result = await AsyncInstance.post(`appointment-practitioner-filter`, body)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const AptInfo = createAsyncThunk('apptCalendar/AptInfo', async (body) => {
  let result = await AsyncInstance.post(`appointment-information`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
