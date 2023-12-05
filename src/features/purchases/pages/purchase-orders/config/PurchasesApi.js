import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

// services Main

export const GetPurchaseOrders = createAsyncThunk('purchases/GetPurchaseOrders', async (body) => {
  let result = await apiInstance
    .post(`purchase-order-list`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const SearchPurchaseVendors = createAsyncThunk('purchases/SearchPurchaseVendors', async (text) => {
  let result = await apiInstance
    .get(`search-purchase-vendor/${text}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const SearchPurchaseProducts = createAsyncThunk('purchases/SearchPurchaseProducts', async (text) => {
  let result = await apiInstance
    .get(`purchase-product-search/${text}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
