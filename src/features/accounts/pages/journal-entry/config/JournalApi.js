import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

export const getAllCostCenter = createAsyncThunk('journal/getAllCostCenter', async () => {
  let result = await AsyncInstance.get(`parent-cost-center`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const getChartOfAccounts = createAsyncThunk('journal/chartOfAccounts', async (body) => {
  let result = await AsyncInstance.post(`chart-of-account`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const getPartyBySearch = createAsyncThunk('journal/GetPartyBySearch', async (body) => {
  let result = await AsyncInstance.get(`search-party/${body.party}?search=`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const getDimensionBySearch = createAsyncThunk('journal/getDimensionBySearch', async (body) => {
  let result = await AsyncInstance.get(`search-dimension/${body.dimensionType}/${body.search}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const addJournal = createAsyncThunk('journal/addJournal', async (body) => {
  let result = await apiInstance
    .post('add-journal-entry', body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});
export const getAllJournals = createAsyncThunk(
  'journal/getAllJournals',
  async (body) =>
    await apiInstance
      .post(`journal-entry?`, body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      })
);
