import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

// export const getAllCostCenter = createAsyncThunk(
//   'journal/getAllCostCenter',
//   async () =>
//     await AsyncInstance.get(`parent-cost-center`)
//       .then((response) => {
//         return response;
//       })
//       .catch((error) => {
//         return error.response;
//       })
// );

// export const getChartOfAccounts = createAsyncThunk(
//   'journal/chartOfAccounts',
//   async () =>
//     await AsyncInstance.get(`child-chart-account`) //child-chart-account
//       .then((response) => {
//         return response;
//       })
//       .catch((error) => {
//         return error.response;
//       })
// );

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

// export const addJournal = createAsyncThunk('journal/addJournal', async (body) => {
//   let result = await apiInstance
//     .post('draft-journal-entry', body)
//     .then((response) => {
//       return response;
//     })
//     .catch((error) => {
//       return error.response;
//     });
//   return result;
// });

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

export const getSingleStock = createAsyncThunk('stock/getSingleStock', async (body) =>
    await apiInstance
      .get(`view-approve-inventory-stock/${body.id}`, body.obj)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      })
);

// export const updateJournal = createAsyncThunk(
//   'journal/updateJournal',
//   async ({ id, ...rest }) =>
//     await apiInstance
//       .post(`update-journal-entry/${id}`, rest)
//       .then((response) => {
//         return response;
//       })
//       .catch((error) => {
//         return error.response;
//       })
// );

// export const approveJournal = createAsyncThunk(
//   'journal/approveJournal',
//   async (body) =>
//     await apiInstance
//       .post('approve-journal-entry', body)
//       .then((response) => {
//         return response;
//       })
//       .catch((error) => {
//         return error.response;
//       })
// );

export const stockDelete = createAsyncThunk('stock/stockDelete',async (body) =>
    await apiInstance
      .post(`delete-inventory-stock/${body?.id}`, body?.obj)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      })
);

export const getAllStocks = createAsyncThunk('stock/getAllStocks', async (body) =>
    await apiInstance
      .post(`inventory-stock`, body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      })
);