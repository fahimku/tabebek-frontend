import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const ServiceOrderSlice = createSlice({
  name: 'serviceorder',
  initialState: {
    soFilterObj: {
      start_point: 0,
      limit: 10,
      search: '',
      bill_type: '',
      patient_id: '',
      start_date: null,
      end_date: null,
      created_by_id: '',
      staff_id: '',
      code: '',
      approved_by_id: '',
      draft_number: '',
      order_number: '',
      status: '',
      appointment_number: '',
    },
    serviceOrderList: [],
    singlebillAppointmentList: [],
    serviceOrderStatus: false,
    footerTotalObj: null,
    selectedItemsList: [],
    serviceOrderCustomerList: [],
    serviceOrderPatientList: [],
    singleServiceOrderObj: null,
    soStaffList: [],
    soStaffSpList: [],
    fetchObj: {
      specialty_id: null,
      sub_specialty_id: null,
      staff_id: null,
      patient_id: null,
    },
    soPatient: {
      patient_id: null,
      is_group: false,
      is_multiple: false,
    },
    printObjectServiceOrderView: null,
    unallocatedPaymentList: [],
    totalUnallocatedAmt: 0,
    amendSOId: null,
    soLinkedTrancObj: null,
    cashCustomerObj: [],
    soAdvanceConnections: [],
    soApptConnections: [],
    soInvConnections: [],
    soPaymentsConnections: [],
  },
  reducers: {
    handleSOFilters: (state, { payload }) => {
      if (payload?.check === 'changeValue') {
        state.soFilterObj[payload?.name] = payload?.value;
      } else if (payload?.check === 'replaceObj') {
        state.soFilterObj = payload?.value;
      }
    },
    handlePrintObjectServiceOrderView: (state, { payload }) => {
      state.printObjectServiceOrderView = payload;
    },
    handleServiceOrderStatus: (state, { payload }) => {
      state.serviceOrderStatus = payload;
    },
    handleSOPatient: (state, { payload }) => {
      if (payload?.check === 'CHANGE_VALUE') {
        state.soPatient[payload?.name] = payload?.value;
      } else if (payload?.check === 'REPLACE_OBJ') {
        state.soPatient = payload?.value;
      }
    },
    handleFetchObj: (state, { payload }) => {
      if (payload?.check === 'changeValue') {
        state.fetchObj[payload?.name] = payload?.value;
      } else if (payload?.check === 'spList') {
        state.soStaffSpList = payload?.value;
      } else if (payload?.check === 'replaceObj') {
        state.fetchObj = payload?.value;
      }
    },
    handleSOReset: (state, _) => {
      state.soStaffSpList = [];
      state.soStaffList = [];
      state.amendSOId = null;
      state.singleServiceOrderObj = null;
      state.selectedItemsList = [];
      state.footerTotalObj = null;
      state.soPatient = {
        patient_id: null,
        is_group: false,
        is_multiple: false,
      };
    },
    handleUnallocateAmount: (state, { payload }) => {
      if (payload?.check === 'allowAmt') {
        var newArr = [...state.unallocatedPaymentList];
        newArr[payload?.index].allocate_amount = payload?.newValue;
        state.totalUnallocatedAmt = newArr.reduce((a, c) => a + parseFloat(c?.allocate_amount), 0);
        state.unallocatedPaymentList = newArr;
      } else if (payload?.check === 'fillAllow') {
        state.totalUnallocatedAmt = payload?.advanceAmt;
      } else if (payload?.check === 'empty') {
        state.totalUnallocatedAmt = 0;
        state.unallocatedPaymentList = [];
      }
    },
    handleSOList: (state, { payload }) => {
      var newArr = [...state.serviceOrderList?.data];
      state.serviceOrderList.data = newArr?.filter((i) => i?.id !== payload);
    },
    handleSOAmendObj: (state, { payload }) => {
      if (payload?.check === 'amendObj') {
        state.amendSOId = state.singleServiceOrderObj?.id;
        var newObj = {
          ...state.singleServiceOrderObj,
          status: 'Amend',
        };
        // delete newObj.id;
        state.singleServiceOrderObj = newObj;
      } else if (payload?.check === 'reset') {
        state.amendSOId = null;
      }
    },
    handleSOLinkedTranc: (state, { payload }) => {
      if (payload?.check === 'linkTrancObj') {
        state.soLinkedTrancObj = payload.newObj;
      } else if (payload?.check === 'reset') {
        state.soLinkedTrancObj = null;
      }
    },
    handleSODeleteItem: (state, { payload }) => {
      var newArr = state.serviceOrderList?.data?.filter((i) => i?.id !== payload?.soId);
      state.serviceOrderList.data = newArr;
    },
    handleSOConnections: (state, { payload }) => {
      if (payload?.check === 'unlink_so_receipt') {
        state.soPaymentsConnections = state.soPaymentsConnections?.filter((i) => i?.branch_receipt_id !== payload?.id);
      } else if (payload?.check === 'unlink_so_advance') {
        state.soAdvanceConnections = state.soAdvanceConnections?.filter((i) => i?.settle_id !== payload?.id);
      } else if (payload?.check === 'empty') {
        state.soAdvanceConnections = [];
        state.soApptConnections = [];
        state.soInvConnections = [];
        state.soPaymentsConnections = [];
      }
    },
  },

  extraReducers: {
    ['serviceorder/GetServiceOrders/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.serviceOrderList = data;
      }
    },
    ['serviceorder/GetSingleBillingAppointment/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singlebillAppointmentList = data?.data;
      }
    },
    ['serviceorder/DeleteServiceOrder/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['serviceorder/CancelServiceOrder/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['serviceorder/GetSingleServiceOrder/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        if (state.singleServiceOrderObj?.status === 'Amend') {
          state.singleServiceOrderObj = {
            ...data?.data,
            status: 'Amend',
          };
        } else {
          state.singleServiceOrderObj = data?.data;
        }
        var arr = data?.data?.bill_services?.map((item) => {
          return {
            ...item,
            discount: item?.implement_discount,
            discount_amount: item?.implement_discount_amount,
            appt_qty: 0,
          };
        });
        state.selectedItemsList = arr;
      }
    },
    ['serviceorder/GetRefrralServiceOrder/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleServiceOrderObj = data?.data;
        var arr = data?.data?.bill_services?.map((item) => {
          return {
            ...item,
            discount: item?.implement_discount,
            discount_amount: item?.implement_discount_amount,
          };
        });
        state.selectedItemsList = arr;
      }
    },
    ['serviceorder/GetApprovedServiceOrderView/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleServiceOrderObj = data?.data;
        state.selectedItemsList = data?.data?.bill_services;
        var quantity = 0;
        var grossAmount = 0;
        var discountAmount = 0;
        var beforeVat = 0;
        var vat = 0;
        var vatExemption = 0;
        var netAmount = 0;
        data?.data?.bill_services?.map((i) => {
          quantity += i?.quantity;
          grossAmount += i?.gross_amount;
          discountAmount += i?.discount_amount;
          beforeVat += i?.before_vat;
          vat += i?.vat;
          vatExemption += i?.vat_exemption;
          netAmount += i?.net_amount;
        });
        state.footerTotalObj = {
          quantity,
          gross_amount: grossAmount,
          discount_amount: discountAmount,
          before_vat: beforeVat,
          vat,
          citizen_vat_exemption: vatExemption,
          net_amount: netAmount,
        };
      }
    },
    ['serviceorder/UpdateServiceOrder/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleServiceOrderObj = null;
        toast.success(data.message);
      }
    },
    ['serviceorder/OpeningBalanceApi/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['serviceorder/ServiceOrderCustomers/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.serviceOrderCustomerList = data?.data;
      }
    },
    ['serviceorder/ServiceOrderPatients/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.serviceOrderPatientList = data?.data;
      }
    },
    ['serviceorder/SOApprovedPrint/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        // toast.success(data.message);
      }
    },
    ['serviceorder/GetSOStaff/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.soStaffList = data?.data;
      }
    },
    ['serviceorder/SOStaffSp/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.soStaffSpList = data?.data;
      }
    },
    ['serviceorder/CreateServiceOrder/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['serviceorder/CloseOrHoldServiceOrder/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['serviceorder/ReOpenResumeServiceOrder/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['serviceorder/GetUnallocatedPayments/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.unallocatedPaymentList = data?.data?.filter((i) => i?.section !== 'Service Order Amount');
      }
    },
    ['serviceorder/AmendServiceOrder/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['serviceorder/SOUnlinkReceipt/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['serviceorder/SOUnlinkAdvancePayment/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['serviceorder/GetSOConnections/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.soAdvanceConnections = data?.advance_conn;
        state.soApptConnections = data?.appt_conn;
        state.soInvConnections = data?.inv_conn;
        state.soPaymentsConnections = data?.rec_conn;
      }
    },
    ['serviceorder/GetCashCustomers/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.cashCustomerObj = data?.data;
      }
    },
  },
});

export const {
  handleSOFilters,
  handleServiceOrderStatus,
  handlePrintObjectServiceOrderView,
  handleFetchObj,
  handleSOPatient,
  handleSOReset,
  handleUnallocateAmount,
  handleSOList,
  handleSOAmendObj,
  handleSOLinkedTranc,
  handleSODeleteItem,
  handleSOConnections,
} = ServiceOrderSlice.actions;

export default ServiceOrderSlice.reducer;
