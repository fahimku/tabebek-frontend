import { createAsyncThunk } from '@reduxjs/toolkit';
import apiInstance from 'src/config/AxiosInstance';
import AsyncInstance from 'src/config/AsyncAxiosInstance';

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

export const CreateGlobalPatientCredential = createAsyncThunk(
  'patientSettingSlice/CreateGlobalPatientCredential',
  async (body) => {
    let result = await AsyncInstance.post(`assign-multiple-patient-credential`, body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
);

export const GetglobalPCs = createAsyncThunk('patientSettingSlice/GetglobalPCs', async (body) => {
  let result = await AsyncInstance.get(`get-patients-credentials`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DeleteUserFromPatient = createAsyncThunk('patientSettingSlice/DeleteUserFromPatient', async (id) => {
  let result = await AsyncInstance.get(`delete-patient-credential/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DeleteMainPatient = createAsyncThunk('patientSettingSlice/DeleteMainPatient', async (id) => {
  let result = await AsyncInstance.get(`delete-patient-credential/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
