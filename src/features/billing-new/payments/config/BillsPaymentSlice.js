import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const BillsPaymentSlice = createSlice({
  name: 'billspayment',
  initialState: {
    singleSOPaymentObj: null,
    branchPaymentModesList: [],
    paymentChartAccountsList: [],
    paymentChildChartAccountsList: [],
  },
  reducers: {
    handleServiceOrderStatus: (state, { payload }) => {
      state.serviceOrderStatus = payload;
    },
  },
  extraReducers: {
    ['billspayment/GetSingeSOPayment/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleSOPaymentObj = data?.data;
      }
    },
    ['billspayment/ServiceOrderPaymentDraft/fulfilled']: (state, { payload: { data, status } }) => {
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

export const { handleServiceOrderStatus } = BillsPaymentSlice.actions;

export default BillsPaymentSlice.reducer;
