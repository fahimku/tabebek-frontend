import { createSlice, current } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import { cashItemsCalculation } from 'src/utils/billingCalculations';

const CashInvoiceSlice = createSlice({
  name: 'cashInvoice',
  initialState: {
    SOInvData: null,
    cashInvoiceStatus: false,
    ciAdvancePaymentsList: [],
    selectedInvServices: [],
    invFooterObj: null,
    isInvLoading: false,
    invPaymentConnections: [],
    invSOConnections: [],
    invAdvanceConnections: [],
    invApptConnections: [],
    invLinkedTrancObj: null,
  },
  reducers: {
    emptyInvLogs: (state, { payload }) => {
      state.SOInvData.invoice_log = [];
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
    handleInvPkgServices: (state, { payload }) => {
      if (payload?.check === 'addService') {
        var arr = [...state?.selectedInvServices];
        const sIndex = arr.findIndex((item) => !item?.service_order_id && item?.code === payload?.item?.code);
        //&& item?.type === 'Service'
        if (sIndex > -1) arr[sIndex].quantity++;
        else {
          arr.push({
            ...payload?.item,
            quantity: 1,
            actual_quantity: 1,
            type: 'Service',
            discount_type: '%',
          });
        }
        state.selectedInvServices = arr;
      } else if (payload?.check === 'addPackage') {
        var arr = [...state?.selectedInvServices];
        const pIndex = arr.findIndex(
          (item) => !item?.service_order_id && item?.code === payload?.item?.code && item?.type === 'Package'
        );
        if (pIndex > -1) {
          arr[pIndex].quantity++;
        } else {
          var serviceArr = [];
          state?.servicesFromPackagesList?.map((si) => {
            serviceArr.push({ ...si, actual_quantity: si?.quantity, discount_type: '%' });
          });
          arr.push({
            ...payload?.item,
            quantity: 1,
            type: 'Package',
            services: serviceArr,
          });
        }
        state.selectedInvServices = arr;
      } else if (payload?.check === 'qty') {
        var arr = [...state?.selectedInvServices];

        arr[payload?.index].quantity = Number(payload?.value);
        state.selectedInvServices = arr;
      } else if (payload?.check === 'discType') {
        var arr = [...(state?.selectedInvServices || [])];
        arr[payload?.index].discount_type = payload?.value;
        state.selectedInvServices = arr;
      } else if (payload?.check === 'discPercent') {
        var arr = [...(state?.selectedInvServices || [])];
        arr[payload?.index].discount = payload?.value;
        state.selectedInvServices = arr;
      } else if (payload?.check === 'discAmt') {
        var arr = [...(state?.selectedInvServices || [])];
        arr[payload?.index].discount_amount = payload?.value;

        const discPercent =
          Number(payload.value) / (Number(arr[payload.index]?.price) * Number(arr[payload.index]?.quantity));
        arr[payload.index].discount = (discPercent * 100).toFixed(6);

        state.selectedInvServices = arr;
      } else if (payload?.check === 'calc') {
        var arr = [...state?.selectedInvServices];
        const { newArr, footerObj } = cashItemsCalculation(arr, payload?.c_id);
        console.log(newArr, footerObj, current(state?.selectedInvServices));

        state.selectedInvServices = newArr;
        state.invFooterObj = footerObj;
      } else if (payload?.check === 'remove') {
        var arr = [...state?.selectedInvServices];
        var newArr = arr?.filter((_, index) => index !== payload?.index);

        state.selectedInvServices = newArr;
      } else if (payload?.check === 'empty') {
        state.selectedInvServices = [];
        state.invFooterObj = null;
      } else if (payload?.check === 'list') {
        state.selectedInvServices = payload?.newList;
        state.invFooterObj = payload?.newObj;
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
        state.selectedInvServices = data?.data?.services;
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
        state.selectedInvServices = data?.data?.services;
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
  setInvLoading,
  handleCashInvoiceStatus,
  handleCIAdvance,
  handleInvPkgServices,
  handleInvConnections,
  handleInvLinkedTranc,
} = CashInvoiceSlice.actions;

export default CashInvoiceSlice.reducer;
