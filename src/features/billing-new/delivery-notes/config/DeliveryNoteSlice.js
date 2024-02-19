import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import { getDiscountAmount, getGrossAmount } from 'src/constants/helper';

const DeliveryNoteSlice = createSlice({
  name: 'deliverynote',
  initialState: {
    deliveryNoteList: [],
    singleSOForDelivery: null,
    singleDeliveryNoteObj: null,
    deliveryNoteServices: [],
    deliveryNoteStatus: false,
  },
  reducers: {
    handleDeliveryNoteStatus: (state, { payload }) => {
      state.deliveryNoteStatus = payload;
    },
    handleDeliveryNoteServiceTable: (state, { payload }) => {
      var copyArr = [...state.deliveryNoteServices];
      if (payload.check === 'changQty') {
        var selectedItem = payload.item;
        var grossAmt = getGrossAmount(payload.newValue, selectedItem?.price);
        var discAmt = getDiscountAmount(selectedItem?.discount, payload.newValue, selectedItem?.price);
        var netBeforeVat = grossAmt - discAmt;
        var vatAmt = (netBeforeVat / 100) * selectedItem?.tax;
        var netAmt = netBeforeVat + vatAmt; // need to check 
        // var netAmt = netBeforeVat + vatAmt - selectedItem?.vat_exemption;
        console.log({ netAmt, item: payload.item, vatAmt, netBeforeVat, discAmt, grossAmt });
        copyArr[payload.index].net_amount = netAmt;
        copyArr[payload.index].quantity = payload.newValue;
      }
      state.deliveryNoteServices = copyArr;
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
        state.deliveryNoteServices = data?.data?.bill_services;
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
        state.deliveryNoteServices = data?.data?.bill_services;
      }
    },
  },
});

export const { handleDeliveryNoteStatus, handleDeliveryNoteServiceTable } = DeliveryNoteSlice.actions;

export default DeliveryNoteSlice.reducer;
