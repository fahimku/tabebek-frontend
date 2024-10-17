import { createAsyncThunk } from '@reduxjs/toolkit';
import apiInstance from 'src/config/AxiosInstance';

const config = {
  headers: {
    'content-type': 'multipart/form-data',
  },
};
// approval summary
export const GetOnBoardingList = createAsyncThunk(
  'tabebekApplicationSettings/GetOnBoardingList',
  async () =>
    await apiInstance
      .get(`on-boarding-list`)
      .then((response) => response)
      .catch((error) => error.response)
);
export const GetSplash = createAsyncThunk(
  'tabebekApplicationSettings/GetSplash',
  async () =>
    await apiInstance
      .get(`splash-list`)
      .then((response) => response)
      .catch((error) => error.response)
);
export const DeleteSplashScreen = createAsyncThunk(
  'tabebekApplicationSettings/DeleteSplashScreen',
  async (id) =>
    await apiInstance
      .get(`delete-on-boarding/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const AddUpdateSplash = createAsyncThunk('tabebekApplicationSettings/AddUpdateSplash', async (body) => {
  const formData = new FormData();
  formData.append('image', body.image);
  formData.append('heading', body.heading);
  formData.append('content', body.content);
  formData.append('type', body.type);

  return await apiInstance
    .post(`add-update-splash`, formData, config)
    .then((response) => response)
    .catch((error) => error.response);
});
export const AddOnBoarding = createAsyncThunk('tabebekApplicationSettings/AddOnBoarding', async (body) => {
  const formData = new FormData();
  formData.append('image', body.image);
  formData.append('heading', body.heading);
  formData.append('content', body.content);
  formData.append('type', body.type);

  return await apiInstance
    .post(`add-on-boarding`, formData, config)
    .then((response) => response)
    .catch((error) => error.response);
});
export const UpdateOnBoarding = createAsyncThunk(
  'tabebekApplicationSettings/UpdateOnBoarding',
  async ({ id, ...body }) => {
    const formData = new FormData();
    formData.append('image', body.image);
    formData.append('heading', body.heading);
    formData.append('content', body.content);
    formData.append('type', body.type);

    return await apiInstance
      .post(`update-on-boarding/${id}`, formData, config)
      .then((response) => response)
      .catch((error) => error.response);
  }
);
export const ChangeOnBoardingPosition = createAsyncThunk('tabebekApplicationSettings/AddUpdateSplash', async (body) => {
  return await apiInstance
    .post(`on-boarding-position`, body)
    .then((response) => response)
    .catch((error) => error.response);
});
export const GetAskTabebek = createAsyncThunk('tabebekApplicationSettings/GetAskTabebek', async (body) => {
  return await apiInstance
    .post(`ask-tabebek`, body)
    .then((response) => response)
    .catch((error) => error.response);
});
