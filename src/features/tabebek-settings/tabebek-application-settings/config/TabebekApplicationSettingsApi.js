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
export const GetAdvertisement = createAsyncThunk(
  'tabebekApplicationSettings/GetAdvertisement',
  async () =>
    await apiInstance
      .get(`get-advertisement`)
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
export const DeleteAdvertisement = createAsyncThunk(
  'tabebekApplicationSettings/DeleteAdvertisement',
  async (id) =>
    await apiInstance
      .get(`delete-advertisement/${id}`)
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
export const AddAdvertisement = createAsyncThunk('tabebekApplicationSettings/AddAdvertisement', async (body) => {
  const formData = new FormData();
  formData.append('image', body.image);
  formData.append('title', body.title);
  formData.append('link', body.link);
  formData.append('status', body.status);
  formData.append('start_date', body.start_date);
  formData.append('end_date', body.end_date);
  formData.append('type', body.type);

  return await apiInstance
    .post(`add-advertisement`, formData, config)
    .then((response) => response)
    .catch((error) => error.response);
});
export const UpdateAdvertisement = createAsyncThunk('tabebekApplicationSettings/UpdateAdvertisement', async (body) => {
  const formData = new FormData();
  formData.append('image', body.image);
  formData.append('title', body.title);
  formData.append('link', body.link);
  formData.append('status', body.status);
  formData.append('start_date', body.start_date);
  formData.append('end_date', body.end_date);
  formData.append('type', body.type);

  return await apiInstance
    .post(`update-advertisement/${body.id}`, formData, config)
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
export const ChangeAdvertisementPosition = createAsyncThunk(
  'tabebekApplicationSettings/ChangeAdvertisementPosition',
  async (body) => {
    return await apiInstance
      .post(`advertisement-position`, body)
      .then((response) => response)
      .catch((error) => error.response);
  }
);
export const GetAskTabebek = createAsyncThunk('tabebekApplicationSettings/GetAskTabebek', async (body) => {
  return await apiInstance
    .post(`ask-tabebek`, body)
    .then((response) => response)
    .catch((error) => error.response);
});
