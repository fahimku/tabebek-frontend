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
    paymentCustomerList: [],
    paymentPatientList: [],
    paymentPendingInvoiceList: [],
    singlePaymentObj: null,
    advancePaymentList: [],
    advanceGrandTotal: 0,
    paymentFooterCalc: {
      allowcated_amt: 0,
      unAllowcated_amt: 0,
      diff_amt: 0,
    },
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
      } else if (payload.check === 'list') {
        state.splitPaymentJson = payload?.newArr;
      } else if (payload.check === 'del') {
        const newArr = arr.filter((_, i) => i !== payload.index);
        state.splitPaymentJson = newArr;
      }
    },
    handleAdvancePayment: (state, { payload }) => {
      var arr = [...state.advancePaymentList];
      if (payload?.check === 'allowAmt') {
        arr[payload.index].allocate_amount = payload.newValue;
        state.advancePaymentList = arr;
      } else if (payload?.check === 'advanceTotal') {
        var x = 0;
        arr.forEach((i) => {
          x += parseFloat(i?.allocate_amount);
        });
        state.advanceGrandTotal = x;
      } else if (payload?.check === 'list') {
        state.advancePaymentList = payload.newList;
      } else {
        state.advancePaymentList = [];
      }
    },
    handlePaymentInv: (state, { payload }) => {
      if (payload?.check === 'paymentInvCalc') {
        var arr = [...state.paymentPendingInvoiceList];
        var rAmt = parseFloat(payload.receiptAmt);
        var aAmt = parseFloat(state.advanceGrandTotal);
        var totalRecvAmt = rAmt + aAmt;
        var allowAmt = 0;
        var unallowAmt = 0;
        arr?.map((item) => {
          var y = parseFloat(item?.pending_amount);
          if (totalRecvAmt >= y) {
            item.paid_amount = y;
            allowAmt += y;
            unallowAmt = totalRecvAmt - y;
            totalRecvAmt = totalRecvAmt - y;
          } else {
            item.paid_amount = totalRecvAmt;
            allowAmt += totalRecvAmt;
            unallowAmt = 0;
            totalRecvAmt = 0;
          }
        });
        state.paymentFooterCalc = {
          allowcated_amt: allowAmt,
          unAllowcated_amt: unallowAmt,
          diff_amt: 0,
        };

        state.paymentPendingInvoiceList = arr;
      } else if (payload?.check === 'allocatedInput') {
        var arr = [...state.paymentPendingInvoiceList];
        arr[payload.index].paid_amount = payload.newValue;
        state.paymentPendingInvoiceList = arr;
      } else if (payload?.check === 'paymentCalcFromAdvance') {
        var arr = [...state.paymentPendingInvoiceList];
        var rAmt = parseFloat(payload.receiptAmt);
        var aAmt = parseFloat(state.advanceGrandTotal);
        var totalRecvAmt = rAmt + aAmt;
        var diffAmt = 0;
        var allowAmt = 0;
        var unallowAmt = 0;

        arr?.map((item) => {
          var y = parseFloat(item?.paid_amount);
          if (totalRecvAmt >= y) {
            allowAmt += y;
            unallowAmt = totalRecvAmt - y;
            totalRecvAmt = totalRecvAmt - y;
            diffAmt += 0;
          } else {
            diffAmt += y - totalRecvAmt;
            totalRecvAmt = 0;
          }
        });

        state.paymentFooterCalc = {
          allowcated_amt: allowAmt,
          unAllowcated_amt: unallowAmt,
          diff_amt: diffAmt,
        };

        state.paymentPendingInvoiceList = arr;
      } else if (payload?.check === 'list') {
        state.paymentPendingInvoiceList = payload.newList;
      } else if (payload?.check === 'footerCalc') {
        state.paymentFooterCalc = payload.newObj;
      } else if (payload?.check === 'empty') {
        state.paymentPendingInvoiceList = [];
      }
    },

    handlePaymentReset: (state, { payload }) => {
      state.soPaymentStatus = false;
      state.singleSOPaymentObj = null;
      state.branchPaymentModesList = [];
      state.paymentChartAccountsList = [];
      state.paymentChildChartAccountsList = [];
      state.splitPaymentJson = [];
      state.paymentCustomerList = [];
      state.paymentPatientList = [];
      state.paymentPendingInvoiceList = [];
      state.singlePaymentObj = null;
      state.advancePaymentList = [];
      state.advanceGrandTotal = 0;
      state.paymentFooterCalc = null;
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
        state.branchPaymentModesList = [
          ...data?.data,
          {
            id: 0,
            mode: 'Split',
            type: 'Split',
            business_unit_id: '',
            account_id: '',
            account_code: '',
            english_name: '',
          },
        ];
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
    ['billspayment/PaymentCustomers/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.paymentCustomerList = data?.data;
      }
    },
    ['billspayment/PaymentPatients/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.paymentPatientList = data?.data;
      }
    },
    ['billspayment/PaymentPendingInvoices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.paymentPendingInvoiceList = data?.data;
      }
    },
    ['billspayment/DraftSimplePayment/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['billspayment/GetSingleSimplePayment/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singlePaymentObj = data?.data;
      }
    },
    ['billspayment/UpdateSimpleDraftPayment/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['billspayment/GetAdvancePayments/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        var arr = [];
        data?.data?.map((i) => {
          if (i?.allocate_amount > i?.unallocated_amount) {
            arr.push({
              ...i,
              allocate_amount: i?.unallocated_amount,
            });
          } else {
            arr.push({
              ...i,
            });
          }
        });
        state.advancePaymentList = arr;
      }
    },
  },
});

export const {
  handleSOPaymentStatus,
  handleSplitPaymentMode,
  handleAdvancePayment,
  handlePaymentInv,
  handlePaymentReset,
} = BillsPaymentSlice.actions;

export default BillsPaymentSlice.reducer;
