import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const BalanceSheetSlice = createSlice({
  name: 'balancesheet',
  initialState: {
    balanceSheetList: [],
  },
  reducers: {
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
  },
});

export const { handleBalanceSheetList } = BalanceSheetSlice.actions;

export default BalanceSheetSlice.reducer;
