import { createSlice } from '@reduxjs/toolkit';
import moment from 'moment';
import { toast } from 'react-toastify';

const ProfitAndLossSlice = createSlice({
  name: 'profitAndLoss',
  initialState: {
    profitLossFilters: {
      business_unit_id: [],
      cost_center: [],
      type: '',
      dimensions: [],
      filter_date: {
        start: new Date(),
        end: new Date(),
      },
      filter_date_date_type: 'this_month',
      comparisonObj: {
        comparison: 'none',
        amount: 1,
        cingDate: {
          start: new Date(),
          end: new Date(),
        },
      },
      filterKey: 'show_all',
      status: 'Approved',
    },
    profitLossList: [],
  },
  reducers: {
    handleProfitLossFilters: (state, { payload }) => {
      if (payload.check === 'changeValue') {
        state.profitLossFilters[payload.name] = payload.value;
      } else if (payload.check === 'DATE_FILTER') {
        state.profitLossFilters.filter_date = payload.value;
        state.profitLossFilters.filter_date_date_type = payload.filterType;
      }
    },
    handleProfitLossList: (state, { payload }) => {
      var arr = state.profitLossList?.data?.filter((item) => item?.id !== payload.id);
      state.profitLossList = arr === undefined ? [] : arr;
    },
  },
  extraReducers: {
    ['profitAndLoss/GetprofitLossData/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.profitLossList = data?.data;
      }
    },
  },
});

export const { handleProfitLossFilters, handleProfitLossList } = ProfitAndLossSlice.actions;

export default ProfitAndLossSlice.reducer;
