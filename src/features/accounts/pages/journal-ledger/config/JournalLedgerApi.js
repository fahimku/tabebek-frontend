import { createAsyncThunk } from '@reduxjs/toolkit';
import apiInstance from 'src/config/AxiosInstance';

export const GetgeneralLedger = createAsyncThunk(
  'journalledger/GeneralLedger',
  async (body) =>
    await apiInstance
      .post(`general-ledger`, body)
      .then((response) => response)
      .catch((error) => error.response)
);
