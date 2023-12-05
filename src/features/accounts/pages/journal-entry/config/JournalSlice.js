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
  },
  reducers: {
    hideShowTableColumns(state, action) {
      state.journals.tableColumns[action.payload] = !state.journals.tableColumns[action.payload]
    },
  },
  extraReducers: {},
});

export const { hideShowTableColumns } = JournalSlice.actions;

export default JournalSlice.reducer;
