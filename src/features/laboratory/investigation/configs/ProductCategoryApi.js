import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

// services Main

export const getInventoryProductList = createAsyncThunk(
  'inventory/productList',
  async (body) =>
    await apiInstance
      .post(`product-list`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

export const downloadDemo = createAsyncThunk(
  'inventory/downloadDemo',
  async () =>
    await AsyncInstance.get(`download-excel-format/inventory_product`)
      .then((response) => response)
      .catch((error) => error.response)
);
export const businessUnitTaxList = createAsyncThunk(
  'inventory/businessUnitTax',
  async () =>
    await AsyncInstance.get(`business-unit-tax`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const categoriesList = createAsyncThunk(
  'inventory/categoriesList',
  async () =>
    await AsyncInstance.get(`child-inventory-category`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const unitTypesList = createAsyncThunk(
  'inventory/unitTypesList',
  async () =>
    await AsyncInstance.get(`inventory-unit-type-list`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const getInventoryParentCategories = createAsyncThunk(
  'inventory/parentCategory',
  async () =>
    await AsyncInstance.get(`inventory-parent-category`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const addProduct = createAsyncThunk(
  'inventory/addProduct',
  async (body) =>
    await apiInstance
      .post(`add-product`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

export const updateProduct = createAsyncThunk(
  'inventory/updateProduct',
  async ({ id, ...body }) =>
    await apiInstance
      .post(`update-product/${id}`, body)
      .then((response) => response)
      .catch((error) => error.response)
);
export const exportProduct = createAsyncThunk(
  'inventory/exportProduct',
  async (body) =>
    await apiInstance
      .post(`export-product`, body)
      .then((response) => response)
      .catch((error) => error.response)
);
export const importProduct = createAsyncThunk(
  'inventory/importProduct',
  async (body) =>
    await apiInstance
      .post(`import-product`, body)
      .then((response) => response)
      .catch((error) => error.response)
);
export const getAccounts = createAsyncThunk(
  'inventory/productAccounts',
  async () =>
    await AsyncInstance.get(`child-chart-account`)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      })
);
export const deleteProduct = createAsyncThunk(
  'inventory/deleteProduct',
  async ({ id, type }) =>
    await apiInstance
      .get(`delete-product/${id}/${type == 0 ? 'delete' : 'forceDelete'}`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const restoreProduct = createAsyncThunk(
  'inventory/restoreProduct',
  async (id) =>
    await apiInstance
      .get(`restore-product/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const viewProduct = createAsyncThunk(
  'inventory/viewProduct',
  async (id) =>
    await apiInstance
      .get(`view-product/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const getRecipeProductList = createAsyncThunk(
  'inventory/recipeProductList',
  async (query) =>
    await apiInstance
      .get(`recipe-product-list?search=${query}`)
      .then((response) => response)
      .catch((error) => error.response)
);
