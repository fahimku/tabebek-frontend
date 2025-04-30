import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const initialState = {
  stockList: [],
  stockListFilters: {
    start_date: '',
    end_date: '',
    entry_number: '',
    draft_number: '',
    business_unit_id: null,
    entry_status: 'All',
    order_by: 'posting_date',
    order_by_type: 'desc',
    start_point: 0,
    limit: 10,
  },
  editStockData: null,
  costCenterList: [],
  accountsList: [],
  parties: {
    customer: [],
    vendors: [],
    employee: [],
  },
  dimensions: {
    department: [],
    location: [],
    project: [],
    employee: [],
  },
};

const StockSlice = createSlice({
  name: 'Stocks',
  initialState,
  reducers: {
    handleFilters(state, { payload }) {
      // state.stockListFilters[payload.check] = payload.value;
      state.stockListFilters = payload;
    },
    hideShowTableColumns(state, action) {
      localStorage.setItem(action.payload, !state.tableColumns[action.payload]);
      state.tableColumns[action.payload] = !state.tableColumns[action.payload];
    },
    resetReduxSlice(state, _) {
      // console.log('come here', initialState);
    },
  },
  extraReducers: {
    ['stock/getAllStocks/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.stockList = data?.data;
      }
    },
    ['stock/approveJournal/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['stock/getSingleStock/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.editStockData = data?.data;
      }
    },
    ['stock/getAllCostCenter/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.costCenterList = data?.data;
      }
    },
    ['stock/addJournal/fulfilled']: (state, { payload }) => {
      if (payload.status) {
        toast.success(payload.data.message);
      }
    },
    ['stock/updateJournal/fulfilled']: (state, { payload }) => {
      if (payload.status) {
        toast.success(payload.data.message);
      }
    },
    ['stock/chartOfAccounts/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.accountsList = data?.data;
      }
    },
    ['stock/GetPartyBySearch/fulfilled']: (
      state,
      {
        payload: { data, status },
        meta: {
          arg: { party },
        },
      }
    ) => {
      if (status === 200) {
        state.parties[party.toLowerCase()] = data?.data;
      }
    },
    ['stock/getDimensionBySearch/fulfilled']: (
      state,
      {
        payload: { data, status },
        meta: {
          arg: { dimensionType },
        },
      }
    ) => {
      if (status === 200) {
        state.dimensions[dimensionType.toLowerCase()] = data?.data;
      }
    },
  },
});

export const { hideShowTableColumns, handleFilters, resetReduxSlice } = StockSlice.actions;

export default StockSlice.reducer;
