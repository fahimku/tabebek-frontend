import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const BillsPaymentSlice = createSlice({
  name: 'billspayment',
  initialState: {
    soPaymentStatus: false,
    singleSOPaymentObj: null,
    branchPaymentModesList: [],
    paymentChartAccountsList: [],
    paymentChildChartAccountsList: [],
    splitPaymentJson: [
      {
        mode_of_payment: null,
        amount: 0,
        trans_id: '',
      },
    ],
  },
  reducers: {
    handleSOPaymentStatus: (state, { payload }) => {
      state.soPaymentStatus = payload;
    },
    handleSplitPaymentMode: (state, { payload }) => {
      const arr = [...state.splitPaymentJson];
      if (payload.check === 'add') {
        arr.push({
          mode_of_payment: '',
          amount: 0,
          trans_id: '',
        });
        state.splitPaymentJson = arr;
      } else if (payload.check === 'update') {
        arr[payload.index][payload.name] = payload.newValue;
        state.splitPaymentJson = arr;
      } else if (payload.check === 'del') {
        const newArr = arr.filter((_, i) => i !== payload.index);
        state.splitPaymentJson = newArr;
      }
    },
  },
  extraReducers: {
    ['billspayment/GetSingeSOPayment/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleSOPaymentObj = data?.data;
      }
    },
    ['billspayment/GetDraftSOPayment/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleSOPaymentObj = data?.data;
      }
    },
    ['billspayment/ServiceOrderPaymentDraft/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast?.success(data?.message);
      }
    },
    ['billspayment/ServiceOrderPaymentUpdateDraft/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast?.success(data?.message);
      }
    },
    ['billspayment/ServiceOrderPaymentApprove/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast?.success(data?.message);
      }
    },
    ['billspayment/ServiceOrderPaymentCancel/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast?.success(data?.message);
      }
    },
    ['billspayment/ServiceOrderPaymentDelete/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast?.success(data?.message);
      }
    },
    ['billspayment/BranchPaymentModes/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.branchPaymentModesList = data?.data;
      }
    },
    ['billspayment/GetPaymentChartAccounts/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.paymentChartAccountsList = data?.data;
      }
    },
    ['billspayment/GetPaymentChildChartAccounts/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.paymentChildChartAccountsList = data?.data;
      }
    },
    ['billspayment/GetServiceOrderPaymentHistory/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        // state.GetServiceOrderPaymentHistoryList = data?.data;
      }
    },
  },
});

export const { handleSOPaymentStatus, handleSplitPaymentMode } = BillsPaymentSlice.actions;

export default BillsPaymentSlice.reducer;
