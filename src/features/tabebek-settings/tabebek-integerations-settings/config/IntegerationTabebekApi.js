import { createAsyncThunk } from '@reduxjs/toolkit';
import apiInstance from 'src/config/AxiosInstance';

export const CreateIntegerationZATCA = createAsyncThunk(
  'integeration-tabebek/CreateIntegerationZATCA',
  async (body) => {
    await apiInstance
      .post('add-zatca-on-boarding', body)
      .then((response) => response)
      .catch((error) => error.response);
  }
);

export const ZatcaWithOnBoarding = createAsyncThunk('integeration-tabebek/ZatcaWithOnBoarding', async (body) => {
  await apiInstance
    .post('zatca-on-boarding', body)
    .then((response) => response)
    .catch((error) => error.response);
});

// export const ZatcaOnboardingView = createAsyncThunk('integeration-tabebek/ZatcaOnboardingView', async (body) => {
//   await apiInstance
//     .get('get-zatca-on-boarding')
//     .then((response) => response)
//     .catch((error) => error.response);
// });

export const ZatcaOnboardingView = createAsyncThunk('integeration-tabebek/ZatcaOnboardingView', async () => {
  let result = await apiInstance
    .get(`get-zatca-on-boarding`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const IntegrationList = createAsyncThunk('integeration-tabebek/IntegrationList', async (body) => {
  let result = await apiInstance
    .post(`integration-list`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const SaveIntegration = createAsyncThunk('IntegerationTabebekSlice/SaveIntegration', async (body) => {
    return await apiInstance
      .post(`save-integration`, body)
      .then((response) => response)
      .catch((error) => error.response);
  }
);