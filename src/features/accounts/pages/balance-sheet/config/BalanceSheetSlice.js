import { createSlice } from '@reduxjs/toolkit';
import moment from 'moment';
import { toast } from 'react-toastify';

const BalanceSheetSlice = createSlice({
  name: 'balancesheet',
  initialState: {
    balanceSheetFilters: {
      business_unit_id: [],
      dimensions: [],
      type: '',
      cost_center: [],
      filter_date: moment(),
      filter_date_date_type: 'today',
      comparisonObj: {
        comparison: 'none',
        amount: 1,
        cingDate: moment(),
      },
      filterKeys: [],
      status: 'Approved',
    },
    balanceSheetList: [],
    reportDimentionsList: [],
    reportCostCentersList: [],
  },
  reducers: {
    handleBalanceSheetFilters: (state, { payload }) => {
      if (payload.check === 'changeValue') {
        state.balanceSheetFilters[payload.name] = payload.value;
      } else if (payload.check === 'DATE_FILTER') {
        state.balanceSheetFilters.filter_date = payload.value;
        state.balanceSheetFilters.filter_date_date_type = payload.filterType;
      }
    },
    handleBalanceSheetList: (state, { payload }) => {
      var arr = state.balanceSheetList?.data?.filter((item) => item?.id !== payload.id);
      state.balanceSheetList = arr === undefined ? [] : arr;
    },
  },
  extraReducers: {
    ['balancesheet/GetBalanceSheetData/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.balanceSheetList = data?.data;
      }
    },
    ['balancesheet/getReportDimentions/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.reportDimentionsList = data?.data;
      }
    },
    ['balancesheet/getReportCostCenters/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.reportCostCentersList = data?.data;
      }
    },
  },
});

export const { handleBalanceSheetFilters, handleBalanceSheetList } = BalanceSheetSlice.actions;

export default BalanceSheetSlice.reducer;
