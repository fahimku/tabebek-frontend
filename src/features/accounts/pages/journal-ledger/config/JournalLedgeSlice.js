import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const JournalLedgerSlice = createSlice({
  name: 'generalledger',
  initialState: {
    vendorsList: [],
    generalLedgerList: [],
  },
  reducers: {
    handleVendorList: (state, { payload }) => {
      var arr = state.vendorsList?.data?.filter((item) => item?.id !== payload.id);
      state.vendorsList = arr === undefined ? [] : arr;
    },
  },
  extraReducers: {
    ['generalledger/GetgeneralLedger/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.generalLedgerList = data?.data;
      }
    },
  },
});

export const { handleVendorList } = JournalLedgerSlice.actions;

export default JournalLedgerSlice.reducer;
