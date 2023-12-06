import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const JournalSlice = createSlice({
  name: 'Journals',
  initialState: {
    tableColumns: {
      account: true,
      credit: true,
      description: true,
      debit: true,
      costCenter: true,
      party: true,
      dimension: true,
    },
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
  },
  reducers: {
    hideShowTableColumns(state, action) {
      state.tableColumns[action.payload] = !state.tableColumns[action.payload];
    },
  },
  extraReducers: {
    ['journal/getAllCostCenter/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.costCenterList = data?.data;
      }
    },
    ['journal/chartOfAccounts/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.accountsList = data?.data;
      }
    },
    ['journal/GetPartyBySearch/fulfilled']: (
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
    ['journal/getDimensionBySearch/fulfilled']: (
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

export const { hideShowTableColumns } = JournalSlice.actions;

export default JournalSlice.reducer;
