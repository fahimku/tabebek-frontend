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
  },
  reducers: {
    handleSOPaymentStatus: (state, { payload }) => {
      state.soPaymentStatus = payload;
    },
  },
  extraReducers: {
    ['billspayment/GetSingeSOPayment/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleSOPaymentObj = data?.data;
        // {
        //   ...data?.data,
        //   service_order: [
        //     {
        //       services: data?.data?.bill_services,
        //     },
        //   ],
        // };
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

export const { handleSOPaymentStatus } = BillsPaymentSlice.actions;

export default BillsPaymentSlice.reducer;
