import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from '../../../../../config/AsyncAxiosInstance';

export const WebAptRequests = createAsyncThunk('tempappt/WebAptRequests', async (body) => {
  let result = await AsyncInstance.post(`web-appointment-request`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const WebAptRequestsStatus = createAsyncThunk('tempappt/WebAptRequestsStatus', async (body) => {
  let result = await AsyncInstance.post(`web-appointment-request-status/${body?.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const WebAptRequestsDelete = createAsyncThunk('tempappt/WebAptRequestsDelete', async (body) => {
  let result = await AsyncInstance.post(`web-appointment-request-delete/${body?.id}/delete`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const CreateAptForTempPatient = createAsyncThunk('tempappt/CreateAptForTempPatient', async (body) => {
  let result = await AsyncInstance.post(`temp-create-appointment`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const TempRandomMrn = createAsyncThunk('tempappt/TempRandomMrn', async (type) => {
  let result = await AsyncInstance.get(`code-generate/${type}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
