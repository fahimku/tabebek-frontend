import { createAsyncThunk } from '@reduxjs/toolkit';
import apiInstance from 'src/config/AxiosInstance';
import AsyncInstance from 'src/config/AsyncAxiosInstance';

export const GetBalanceSheetData = createAsyncThunk('balancesheet/GetBalanceSheetData', async (body) => {
  let result = await apiInstance
    .post(`balance-sheet-report`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const getReportCostCenters = createAsyncThunk('balancesheet/getReportCostCenters', async () => {
  let result = await apiInstance
    .get(`global-cost-center`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const getReportDimentions = createAsyncThunk('balancesheet/getReportDimentions', async (body) => {
  let result = await AsyncInstance.post(`find-dimension`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
