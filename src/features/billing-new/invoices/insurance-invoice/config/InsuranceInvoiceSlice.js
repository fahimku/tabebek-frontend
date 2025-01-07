import { createSlice, current } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import { invoiceCreditItemsCalc } from 'src/utils/billingCalculations';

const CashInvoiceSlice = createSlice({
  name: 'cashInvoice',
  initialState: {
    SOInvData: null,
    cashInvoiceStatus: false,
    ciAdvancePaymentsList: [],
    selectedInvServices: [],
    allInvServices: [],
    invFooterObj: null,
    isInvLoading: false,
    invPaymentConnections: [],
    invSOConnections: [],
    invAdvanceConnections: [],
    invApptConnections: [],
    invLinkedTrancObj: null,
    invCustomers: [],
  },
  reducers: {
    emptyInvLogs: (state, { payload }) => {
      state.SOInvData.invoice_log = [];
    },
    setInvCustomers: (state, { payload }) => {
      state.invCustomers = payload;
    },
    setInvLoading: (state, { payload }) => {
      state.isInvLoading = payload;
    },
    handleCashInvoiceStatus: (state, { payload }) => {
      state.cashInvoiceStatus = payload;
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
    handleInvConnections: (state, { payload }) => {
      if (payload?.check === 'unlink_inv_receipt') {
        state.invPaymentConnections = state.invPaymentConnections?.filter((i) => i?.id !== payload?.id);
      } else if (payload?.check === 'unlink_inv_advance') {
        state.invAdvanceConnections = state.invAdvanceConnections?.filter((i) => i?.settle_id !== payload?.id);
      } else if (payload?.check === 'empty') {
        state.invPaymentConnections = [];
        state.invSOConnections = [];
        state.invAdvanceConnections = [];
        state.invApptConnections = [];
      }
    },
    handleInvLinkedTranc: (state, { payload }) => {
      if (payload?.check === 'linkTrancObj') {
        state.invLinkedTrancObj = payload.newObj;
      } else if (payload?.check === 'reset') {
        state.invLinkedTrancObj = null;
      }
    },
  },
  extraReducers: {
    ['cashInvoice/GetServiceOrderInvData/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.SOInvData = data?.data;
        state.selectedInvServices = data?.data?.services?.filter((i) => i?.bill_type === data?.data?.bill_type);
        state.allInvServices = data?.data?.services;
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
        state.selectedInvServices = data?.data?.services;
        state.allInvServices = data?.data?.services;
      }
    },
    ['cashInvoice/ViewInvoice/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.SOInvData = data?.data;
      }
    },
    ['cashInvoice/GetCIAdvancePayments/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        // state.ciAdvancePaymentsList = data?.data;
      }
    },
    ['cashInvoice/InvDeliveryNotesItems/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.SOInvData = data?.data;
        var customerObj = data?.data?.customer_information?.find(
          (i) => i?.bill_type === data?.data?.patient_information?.bill_type
        );
        // state.selectedInvServices = data?.data?.services;
        state.selectedInvServices = data?.data?.services?.filter((i) => i?.bill_type === customerObj?.bill_type);
        state.allInvServices = data?.data?.services;
      }
    },
    ['cashInvoice/GetPaymentConnections/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        // state.paymentConnections = data?.data;
      }
    },
    ['cashInvoice/InvAdvanceUnlink/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['cashInvoice/InvPaymentUnlink/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['cashInvoice/GetInvConnections/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.invPaymentConnections = data?.rec_conn;
        state.invSOConnections = data?.so_conn;
        state.invAdvanceConnections = data?.advance_conn;
        state.invApptConnections = data?.appt_conn;
      }
    },
    ['cashInvoice/CancelInvoice/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
  },
});

export const {
  emptyInvLogs,
  setInvCustomers,
  setInvLoading,
  handleCashInvoiceStatus,
  handleCIAdvance,
  handleInvConnections,
  handleInvLinkedTranc,
} = CashInvoiceSlice.actions;

export default CashInvoiceSlice.reducer;
