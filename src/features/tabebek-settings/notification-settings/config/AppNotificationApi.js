import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

// approval summary
export const CreateApptConfirmationTemplate = createAsyncThunk(
  'apptsettings/CreateApptConfirmationTemplate',
  async (body) =>
    await apiInstance
      .post(`create-reminder-template`, body)
      .then((response) => response)
      .catch((error) => error.response)
);
