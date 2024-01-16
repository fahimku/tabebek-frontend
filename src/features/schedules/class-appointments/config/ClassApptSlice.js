import { createSlice, current } from '@reduxjs/toolkit';

const ClassApptSlice = createSlice({
  name: 'classAppt',
  initialState: {
    aptLoading: false,
  },
  reducers: {
    handleConsentApiCall: (state, { payload }) => {
      state.isConsentApiCall = payload;
    },
  },
  extraReducers: {
    ['classAppt/AptInfo/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        const res = data?.data?.slice(0).sort((a, b) => a.start_time.localeCompare(b.start_time));
        state.aptList = res;
      }
    },
  },
});

export const { handleAptLoading } = ClassApptSlice.actions;

export default ClassApptSlice.reducer;
