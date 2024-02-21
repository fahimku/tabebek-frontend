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
        copyArr[payload.index].quantity = payload.newValue;
        var selectedItem = payload.item;
        var grossAmt = getGrossAmount(payload.newValue, selectedItem?.price);
        var discAmt = getDiscountAmount(
          Number(selectedItem?.discount || 0),
          Number(payload.newValue),
          Number(selectedItem?.price || 0)
        );
        var netBeforeVat = grossAmt - discAmt;
        var vatAmt = selectedItem?.vat_exemption > 0 ? 0 : selectedItem?.vat;
        var netAmt = netBeforeVat + vatAmt; // need to check
        copyArr[payload.index].net_amount = netAmt;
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
        state.deliveryNoteServices = data?.data?.bill_services?.map((i) => {
          return {
            ...i,
            quantity: i?.delivery_item?.quantity,
          };
        });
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
    ['deliverynote/PrintDeliveryNote/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleSOForDelivery = data?.data;
        state.deliveryNoteServices = data?.data?.bill_services;
      }
    },
    ['deliverynote/GetSingleSOForDelivery/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleSOForDelivery = data?.data;
        state.deliveryNoteServices = data?.data?.bill_services;
      }
    },
    ['deliverynote/GetDeliveryFromAppt/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleSOForDelivery = data?.data;
        state.deliveryNoteServices = data?.data?.bill_services?.map((i) => {
          return {
            ...i,
            quantity: 1,
          };
        });
      }
    },
  },
});

export const { handleDeliveryNoteStatus, handleDeliveryNoteServiceTable } = DeliveryNoteSlice.actions;

export default DeliveryNoteSlice.reducer;
