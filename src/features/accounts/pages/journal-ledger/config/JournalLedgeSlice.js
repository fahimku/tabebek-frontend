import { createSlice, current } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const JournalLedgerSlice = createSlice({
  name: 'JL',
  initialState: {
    vendorsList: [],
    journalLedgerList: [],
    JLView: [],
    jLFilters: {
      start_date: null,
      end_date: null,
      patient_id: '',
      account_id: '',
      transaction_number: '',
      party_type: '',
      party_id: '',
      business_unit_id: null,
      status: '',
    },
    data: {},
  },
  reducers: {
    handleFilters(state, { payload }) {
      // state.journalListFilters[payload.check] = payload.value;
      state.jLFilters = payload;
    },
    handleJLNestedData: (state, { payload }) => {
      if (payload?.check === 'newData') {
        console.log(payload?.newValue, 'payload?.newValue');
        var fIndex = state.journalLedgerList?.findIndex((item) => item?.id === payload?.id);
        var preData = state.journalLedgerList[fIndex]?.data;
        state.journalLedgerList[fIndex].data = payload?.newValue;
        // if (preData?.length > 0) {
        //   state.journalLedgerList[fIndex].data = [
        //     ...(state.journalLedgerList[fIndex]?.data || []),
        //     [...payload?.newValue],
        //   ];
        // } else {
        //   state.journalLedgerList[fIndex].data = payload?.newValue;
        // }
      }
    },
    appendNestedData: (state, action) => {
      const { parentId, rows } = action.payload;
      if (!state.data[parentId]) {
        state.data[parentId] = [];
      }
      state.data[parentId] = [...state.data[parentId], ...rows];
    },
  },
  extraReducers: {
    ['JL/GetJournalLedger/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.journalLedgerList = data?.data;
        var arr = [];
        data?.data?.forEach((obj) => {
          arr.push({
            ...obj,
            data: [],
          });
        });
        state.journalLedgerList = arr;
      }
    },
    ['JL/ViewJLDetail/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        // state.ViewJLDetail = data?.data;
      }
    },
  },
});

export const { handleFilters, handleJLNestedData, appendNestedData } = JournalLedgerSlice.actions;

export default JournalLedgerSlice.reducer;
