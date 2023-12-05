import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

// services Main

export const GetUnitTypes = createAsyncThunk('ProductUnitTypes/GetUnitTypes', async (body) => {
  let result = await apiInstance
    .post(`pharmacy-inventory-unit-type`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AddUnitTypes = createAsyncThunk('ProductUnitTypes/AddUnitTypes', async (body) => {
  let result = await apiInstance
    .post(`pharmacy-inventory-unit-type-add`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateUnitTypes = createAsyncThunk('ProductUnitTypes/UpdateUnitTypes', async (body) => {
  let result = await apiInstance
    .post(`pharmacy-inventory-unit-type-update/${body?.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetSingleUnitType = createAsyncThunk('ProductUnitTypes/GetSingleUnitType', async (id) => {
  let result = await apiInstance
    .get(`pharmacy-inventory-unit-type-view/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DeleteSingleUnitType = createAsyncThunk('ProductUnitTypes/DeleteSingleUnitType', async (id) => {
  let result = await apiInstance
    .get(`pharmacy-inventory-unit-type-delete/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
