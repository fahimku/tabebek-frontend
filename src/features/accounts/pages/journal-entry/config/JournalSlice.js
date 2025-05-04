import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const initialState = {
  journalList: [],
  journalListFilters: {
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
  editJournalData: null,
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

const JournalSlice = createSlice({
  name: 'Journals',
  initialState,
  reducers: {
    handleFilters(state, { payload }) {
      // state.journalListFilters[payload.check] = payload.value;
      state.journalListFilters = payload;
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
    ['journal/getAllJournals/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.journalList = data?.data;
      }
    },
    ['journal/approveJournal/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['journal/getSingleJournal/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.editJournalData = data?.data;
      }
    },
    ['journal/GetApprovedViewJE/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.editJournalData = data?.data;
      }
    },
    ['journal/getAllCostCenter/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.costCenterList = data?.data;
      }
    },
    ['journal/addJournal/fulfilled']: (state, { payload }) => {
      if (payload.status) {
        toast.success(payload.data.message);
      }
    },
    ['journal/updateJournal/fulfilled']: (state, { payload }) => {
      if (payload.status) {
        toast.success(payload.data.message);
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

export const { hideShowTableColumns, handleFilters, resetReduxSlice } = JournalSlice.actions;

export default JournalSlice.reducer;
