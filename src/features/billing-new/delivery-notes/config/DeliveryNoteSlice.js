import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const DeliveryNoteSlice = createSlice({
  name: 'deliverynote',
  initialState: {
    deliveryNoteList: [],
    singleSOForDelivery: null,
    deliveryNoteStatus: false,
  },
  reducers: {
    handleDeliveryNoteStatus: (state, { payload }) => {
      state.deliveryNoteStatus = payload;
    },
  },
  extraReducers: {
    ['deliverynote/GetDeliveryNotes/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.deliveryNoteList = data;
      }
    },
    ['deliverynote/GetSingleDeliveryNote/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleDeliveryNoteObj = data?.data;
      }
    },
    ['deliverynote/CreateDeliveryNote/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast?.success(data?.message);
      }
    },
    ['deliverynote/UpdateDraftDeliveryNotes/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast?.success(data?.message);
      }
    },
    ['deliverynote/ApproveDraftDeliveryNotes/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast?.success(data?.message);
      }
    },
    ['deliverynote/DeleteDeliveryNote/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast?.success(data?.message);
      }
    },
    ['deliverynote/GetSingleSOForDelivery/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleSOForDelivery = data?.data;
      }
    },
  },
});

export const { handleDeliveryNoteStatus } = DeliveryNoteSlice.actions;

export default DeliveryNoteSlice.reducer;
