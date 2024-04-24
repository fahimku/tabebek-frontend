import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

export const GetApptId = createAsyncThunk('apptAddUpdate/GetApptId', async () => {
  let result = await AsyncInstance.get(`code-generate/appointment`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const SearchApptPatient = createAsyncThunk('apptAddUpdate/SearchApptPatient', async (query) => {
  console.log(query);
  let result = await AsyncInstance.get(`find-patient?search=${query}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const CreateAppt = createAsyncThunk('apptAddUpdate/CreateAppt', async (body) => {
  console.log('ASDF', body);
  let result = await apiInstance
    .post(`create-appointment`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetApptStaff = createAsyncThunk('apptCalendar/GetApptStaff', async (body) => {
  let result = await AsyncInstance.post(`calendar-practitioner-speciality`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetStaffRoster = createAsyncThunk('apptCalendar/GetStaffRoster', async (body) => {
  let result = await AsyncInstance.post(`calendar-practitioner-roster`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
