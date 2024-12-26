import { createAsyncThunk } from '@reduxjs/toolkit';
import apiInstance from 'src/config/AxiosInstance';



export const GetBranchWarehouse = createAsyncThunk('customer/GetBranchWarehouse', async (id) => {
  let result = await apiInstance
    .get(`branch-warehouse/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const SearchProduct = createAsyncThunk('customer/SearchProduct', async (body) => {
  let result = await apiInstance
    .post(`search-product`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetSingleProduct = createAsyncThunk('customer/GetSingleProduct', async (id) => {
  let result = await apiInstance
    .get(`view-search-product/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AddMaterialRequest = createAsyncThunk('customer/AddMaterialRequest', async (body) => {
  let result = await apiInstance
    .post(`add-material-request`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetAllMaterialRequest = createAsyncThunk('customer/GetAllMaterialRequest', async (body) => {
  let result = await apiInstance
    .post(`material-request`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const DeleteMaterialRequest = createAsyncThunk('customer/DeleteMaterialRequest', async (id) => {
  let result = await apiInstance
    .get(`delete-material-request/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateMaterialRequest = createAsyncThunk('customer/UpdateMaterialRequest', async ({id , ...body}) => {
  let result = await apiInstance
    .post(`update-material-request/${id}`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetSingleMaterialRequest = createAsyncThunk('customer/GetSingleMaterialRequest', async (id) => {
  let result = await apiInstance
    .get(`view-material-request/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const SearchMaterialRequest = createAsyncThunk('customer/SearchMaterialRequest', async (body) => {
  let result = await apiInstance
    .get(`search-product`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
