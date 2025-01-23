import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

export const GetJournalLedger = createAsyncThunk(
  'JL/GetJournalLedger',
  async (body) =>
    await apiInstance
      .post(`general-ledger`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

export const ViewJLDetail = createAsyncThunk(
  'JL/ViewJLDetail',
  async (body) =>
    await AsyncInstance.post(`view-ledger-detail/${body?.id}`, body?.obj)
      .then((response) => response)
      .catch((error) => error.response)
);
