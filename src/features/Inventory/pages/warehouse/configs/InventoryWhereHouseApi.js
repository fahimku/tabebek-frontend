import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

// warehouse Main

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

export const warehouseTreeView = createAsyncThunk(
  'inventory/warehouseTreeView',
  async () =>
    await AsyncInstance.get(`warehouse-tree-view`)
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

export const addWarehouse = createAsyncThunk(
  'inventory/addWarehouse',
  async (body) =>
    await apiInstance
      .post(`add-warehouse`, body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      })
);

export const updateWarehouse = createAsyncThunk(
  'inventory/updateWarehouse',
  async ({ id, ...body }) =>
    await apiInstance
      .post(`update-warehouse/${id}`, body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      })
);

export const deleteWarehouse = createAsyncThunk(
  'inventory/deleteWarehouse',
  async (id) =>
    await apiInstance
      .get(`/delete-warehouse/${id}`)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      })
);
export const childChartAccount = createAsyncThunk(
  'inventory/childChartAccount',
  async () =>
    await AsyncInstance
      .get(`/child-chart-account`)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      })
);
export const parentWarehouse = createAsyncThunk(
  'inventory/parentWarehouse',
  async () =>
    await AsyncInstance
      .get(`/parent-warehouse`) 
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      })
);


export const GetWarehouseData = createAsyncThunk(
  'inventory/GetWarehouseData',
  async (id) =>
    await AsyncInstance.get(`view-warehouse/${id}`)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      })
);


export const GetWarehouseWithBusinessUnit = createAsyncThunk(
  'inventory/GetWarehouseWithBusinessUnit',
  async (id) =>
    await AsyncInstance.get(`branch-warehouse/${id}`)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      })
);