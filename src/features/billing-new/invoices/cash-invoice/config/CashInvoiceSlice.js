import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const CashInvoiceSlice = createSlice({
  name: 'cashInvoice',
  initialState: {
    SOInvData: null,
    cashInvoiceStatus: false,
    ciAdvancePaymentsList: [],
    isDeliveryNote: false,
  },
  reducers: {
    handleCashInvoiceStatus: (state, { payload }) => {
      state.cashInvoiceStatus = payload;
    },
    handleIsDeliveryNote: (state, { payload }) => {
      state.isDeliveryNote = payload;
    },
    handleCIAdvance: (state, { payload }) => {
      var arr = [...state.ciAdvancePaymentsList];
      if (payload?.check === 'allowAmt') {
        if (arr[payload.index]) {
          arr[payload.index].allocate_amount = payload?.newValue;
          state.ciAdvancePaymentsList = arr;
        }
      } else if (payload?.check === 'list') {
        state.ciAdvancePaymentsList = payload?.newList;
      } else {
        state.ciAdvancePaymentsList = [];
      }
    },
  },
  extraReducers: {
    ['cashInvoice/GetServiceOrderInvData/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.SOInvData = data?.data;
      }
    },
    ['cashInvoice/CreateCashInvoice/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['cashInvoice/UpdateDraftCashInvoice/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['cashInvoice/ApproveDraftCashInvoice/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['cashInvoice/AppearDraftInv/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.SOInvData = data?.data;
      }
    },
    ['cashInvoice/GetCIAdvancePayments/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.ciAdvancePaymentsList = data?.data;
      }
    },
  },
});

export const { handleCashInvoiceStatus, handleIsDeliveryNote, handleCIAdvance } = CashInvoiceSlice.actions;

export default CashInvoiceSlice.reducer;
