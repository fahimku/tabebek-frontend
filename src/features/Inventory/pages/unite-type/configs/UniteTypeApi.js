import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

// services Main

export const getInventoryUnitTypes = createAsyncThunk(
  'inventory/unitTypes',
  async (body) =>
    await apiInstance
      .post(`inventory-unit-type`, body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      })
);

export const getGlobalInventoryUnitTypes = createAsyncThunk(
  'inventory/globalUnitTypes',
  async () =>
    await AsyncInstance.get(`global-inventory-unit-type`)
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

export const addInventoryUniteType = createAsyncThunk(
  'inventory/addInventoryUniteType',
  async (body) =>
    await apiInstance
      .post(`inventory-unit-type-add`, body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      })
);

export const updateInventoryUnitType = createAsyncThunk(
  'inventory/updateInventoryUnitType',
  async ({ id, ...body }) =>
    await apiInstance
      .post(`inventory-unit-type-update/${id}`, body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      })
);

export const deleteInventoryUnitType = createAsyncThunk(
  'inventory/deleteUnitType',
  async (id) =>
    await apiInstance
      .get(`/inventory-unit-type-delete/${id}`)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      })
);
