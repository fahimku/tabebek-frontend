import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

// services Main

export const getInventoryCategory = createAsyncThunk(
  'inventory/category',
  async (body) =>
    await apiInstance
      .post(`inventory-category`, body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      })
);

export const businessUnitTaxList = createAsyncThunk(
  'inventory/businessUnitTax',
  async () =>
    await AsyncInstance.get(`business-unit-tax`)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      })
);
export const categoriesList = createAsyncThunk(
  'inventory/categoriesList',
  async () =>
    await AsyncInstance.get(`inventory-category-list`)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      })
);
export const unitTypesList = createAsyncThunk(
  'inventory/unitTypesList',
  async () =>
    await AsyncInstance.get(`inventory-unit-type-list`)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      })
);

export const getInventoryParentCategories = createAsyncThunk(
  'inventory/parentCategory',
  async () =>
    await AsyncInstance.get(`inventory-parent-category`)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      })
);

export const addInventoryCategory = createAsyncThunk(
  'inventory/addCategory',
  async (body) =>
    await apiInstance
      .post(`inventory-category-add`, body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      })
);

export const updateInventoryCategory = createAsyncThunk(
  'inventory/updateCategory',
  async ({ id, ...body }) =>
    await apiInstance
      .post(`inventory-category-update/${id}`, body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        console.log('come here');
        return error.response;
      })
);

export const deleteInventoryCategory = createAsyncThunk(
  'inventory/deleteCategory',
  async (id) =>
    await apiInstance
      .get(`/inventory-category-delete/${id}`)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      })
);
