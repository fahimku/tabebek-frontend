import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const DeliveryNoteSlice = createSlice({
  name: 'deliverynote',
  initialState: {
    serviceOrderList: [],
    deliveryNoteStatus: false,
  },
  reducers: {
    handleDeliveryNoteStatus: (state, { payload }) => {
      state.deliveryNoteStatus = payload;
    },
  },
  extraReducers: {
    ['deliverynote/GetServiceOrders/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.serviceOrderList = data;
      }
    },
  },
});

export const { handleDeliveryNoteStatus } = DeliveryNoteSlice.actions;

export default DeliveryNoteSlice.reducer;
