import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

export const getAllCostCenter = createAsyncThunk(
  'stock/getAllCostCenter',
  async () =>
    await AsyncInstance.get(`parent-cost-center`)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      })
);

export const getChartOfAccounts = createAsyncThunk(
  'stock/getChartOfAccounts',
  async () =>
    await AsyncInstance.get(`search-inventory-accounts`)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      })
);

// export const getPartyBySearch = createAsyncThunk(
//   'journal/GetPartyBySearch',
//   async (body) =>
//     await AsyncInstance.get(`search-party/${body.party}?search=`)
//       .then((response) => {
//         return response;
//       })
//       .catch((error) => {
//         return error.response;
//       })
// );

// export const getDimensionBySearch = createAsyncThunk(
//   'journal/getDimensionBySearch',
//   async (body) =>
//     await AsyncInstance.get(`search-dimension/${body.dimensionType}/${body.search}`)
//       .then((response) => {
//         return response;
//       })
//       .catch((error) => {
//         return error.response;
//       })
// );

export const addStock = createAsyncThunk('stock/addStock', async (body) => {
  let result = await apiInstance
    .post('draft-inventory-stock', body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

// export const getAllJournals = createAsyncThunk(
//   'journal/getAllJournals',
//   async (body) =>
//     await apiInstance
//       .post(`journal-entry`, body)
//       .then((response) => {
//         return response;
//       })
//       .catch((error) => {
//         return error.response;
//       })
// );

export const getSingleStock = createAsyncThunk(
  'stock/getSingleStock',
  async (body) =>
    await apiInstance
      .get(`view-draft-inventory-stock/${body.id}`, body.obj)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      })
);

export const updateStock = createAsyncThunk(
  'stock/updateStock',
  async ({ id, ...rest }) =>
    await apiInstance
      .post(`update-inventory-stock/${id}`, rest)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      })
);

export const approveStock = createAsyncThunk(
  'stock/approveStock',
  async ({ id, ...rest }) =>
    await apiInstance
      .post(`update-inventory-stock/${id}`, rest)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      })
);


export const getApprovedSingleStock = createAsyncThunk(
  'stock/getSingleStock',
  async (body) =>
    await apiInstance
      .get(`view-approve-inventory-stock/${id}`)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      })
);

export const stockDelete = createAsyncThunk(
  'stock/stockDelete',
  async (body) =>
    await apiInstance
      .post(`delete-inventory-stock/${body?.id}`, body?.obj)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      })
);

export const getAllStocks = createAsyncThunk(
  'stock/getAllStocks',
  async (body) =>
    await apiInstance
      .post(`inventory-stock`, body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      })
);

export const getBranchWarehouse = createAsyncThunk(
  'stock/getBranchWarehouse',
  async (id) =>
    await AsyncInstance.get(`branch-warehouse/${id}`)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      })
);

export const GetFilterProduct = createAsyncThunk(
  'stock/GetFilterProduct',
  async (body) =>
    await AsyncInstance.post(`filter-product?search=${body.search}`)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      })
);
