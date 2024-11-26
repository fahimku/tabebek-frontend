import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const mockData = [];
const chatSlice = createSlice({
  name: 'classification',
  initialState: {
    classificationsList: [],
  },
  reducers: {},
  extraReducers: {
    ['classification/GetClassifications/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.classificationsList = data?.data;
      }
    },
  },
});

export const {} = chatSlice.actions;

export default chatSlice.reducer;
