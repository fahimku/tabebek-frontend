import { createAsyncThunk } from '@reduxjs/toolkit';
import apiInstance from 'src/config/AxiosInstance';

export const GetRequsetQuotation = createAsyncThunk('requestQuotation/GetRequsetQuotation', async (body) => {
  let result = await apiInstance
    .post('quotation-request', body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const GetSupliersRequestQuotation = createAsyncThunk(
  'requestQuotation/GetSupliersRequestQuotation',
  async (body) => {
    let result = await apiInstance
      .post('filter-purchase-vendor', body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });
    return result;
  }
);

export const GetProductsRequstQuotation = createAsyncThunk(
  'requestQuotation/GetProductsRequstQuotation',
  async (body) => {
    let result = await apiInstance
      .post('search-product', body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });
    return result;
  }
);



export const GetMaterialRequestRequstQuotation = createAsyncThunk(
  'requestQuotation/GetMaterialRequestRequstQuotation',
  async (body) => {
    let result = await apiInstance
      .post('search-material-request', body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });
    return result;
  }
);

export const AddProductItemRequestQuotation = createAsyncThunk(
  'requestQuotation/AddProductItemRequestQuotation',
  async (id) => {
    let result = await apiInstance
      .get(`view-search-product/${id}`)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });
    return result;
  }
);