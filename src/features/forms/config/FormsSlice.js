import { createSlice } from '@reduxjs/toolkit';

const FormsSlice = createSlice({
  name: 'customForms',
  initialState: {},
  reducers: {
    handleVitalSigns: (state, { payload }) => {},
  },
  extraReducers: {
    ['customForms/CreateAptClinicNote/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        // state.caseSummaryList = data;
      }
    },
  },
});

export const { handleVitalSigns } = FormsSlice.actions;

export default FormsSlice.reducer;
