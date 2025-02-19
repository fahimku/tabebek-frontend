import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const IntegerationTabebekSlice = createSlice({
  name: 'IntegerationTabebekSlice',
  initialState: {
    IngerationsData: [],
  },
  extraReducers: {
    ['serviceorder/CreateIntegerationZATCA/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['serviceorder/ZatcaWithOnBoarding/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['IntegerationTabebekSlice/SaveIntegration/fulfilled']: (_, { payload: { data } }) => {      
      if (data.success) {
        toast.success(data?.message);
      }
    },
  },
});

export default IntegerationTabebekSlice.reducer;
