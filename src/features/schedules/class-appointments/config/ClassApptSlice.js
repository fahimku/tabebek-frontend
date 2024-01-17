import { createSlice, current } from '@reduxjs/toolkit';

const ClassApptSlice = createSlice({
  name: 'classAppt',
  initialState: {
    aptLoading: false,
    classApptObj: null,
  },
  reducers: {
    handleConsentApiCall: (state, { payload }) => {
      state.isConsentApiCall = payload;
    },
  },
  extraReducers: {
    ['classAppt/GetSingleClassAppt/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.classApptObj = data?.data;
      }
    },
  },
});

export const { handleAptLoading } = ClassApptSlice.actions;

export default ClassApptSlice.reducer;
