import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

// services Main

export const GetCategories = createAsyncThunk('ProductCategories/GetCategories', async (body) => {
  let result = await apiInstance
    .post(`pharmacy-inventory-category`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetParientCategories = createAsyncThunk('ProductCategories/GetParientCategories', async () => {
  let result = await AsyncInstance.get(`pharmacy-inventory-parent-category`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AddCategory = createAsyncThunk('ProductCategories/AddCategory', async (body) => {
  let result = await apiInstance
    .post(`pharmacy-inventory-category-add`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateCategory = createAsyncThunk('ProductCategories/UpdateCategory', async (body) => {
  let result = await apiInstance
    .post(`pharmacy-inventory-category-update/${body?.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DeleteCategory = createAsyncThunk('ProductCategories/DeleteCategory', async (id) => {
  let result = await apiInstance
    .get(`pharmacy-inventory-category-delete/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetSingleCategory = createAsyncThunk('ProductCategories/GetSingleCategory', async (id) => {
  let result = await apiInstance
    .get(`pharmacy-inventory-category-view/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
