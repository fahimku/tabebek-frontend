import { createSlice, current } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const JournalLedgerSlice = createSlice({
  name: 'JL',
  initialState: {
    vendorsList: [],
    journalLedgerList: [],
    JLView: [],
  },
  reducers: {
    handleJLNestedData: (state, { payload }) => {
      if (payload?.check === 'newData') {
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

export const { handleJLNestedData } = JournalLedgerSlice.actions;

export default JournalLedgerSlice.reducer;
