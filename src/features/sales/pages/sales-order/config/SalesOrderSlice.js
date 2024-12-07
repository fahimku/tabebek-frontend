import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const SalesOrderSlice = createSlice({
  name: 'serviceorder',
  initialState: {
    salesFilterObj: {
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
      business_unit_id: '',
      customer_id: '',
    },
    salesOrderList: [],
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
      so_type: 'Single',
    },
    printObjectServiceOrderView: null,
    unallocatedPaymentList: [],
    totalUnallocatedAmt: 0,
    soLinkedTrancObj: null,
    cashCustomerObj: [],
    soAdvanceConnections: [],
    soApptConnections: [],
    soInvConnections: [],
    soPaymentsConnections: [],
    soApprovalsConnections: [],
  },
  reducers: {
    handleSaleFilters: (state, { payload }) => {
      if (payload?.check === 'changeValue') {
        state.salesFilterObj[payload?.name] = payload?.value;
      } else if (payload?.check === 'replaceObj') {
        state.salesFilterObj = payload?.value;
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
      state.singleServiceOrderObj = null;
      state.selectedItemsList = [];
      state.footerTotalObj = null;
      state.soPatient = {
        patient_id: null,
        so_type: 'Single',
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
      var newArr = [...state.salesOrderList?.data];
      state.salesOrderList.data = newArr?.filter((i) => i?.id !== payload);
    },
    handleSOLinkedTranc: (state, { payload }) => {
      if (payload?.check === 'linkTrancObj') {
        state.soLinkedTrancObj = payload.newObj;
      } else if (payload?.check === 'reset') {
        state.soLinkedTrancObj = null;
      }
    },
    handleSODeleteItem: (state, { payload }) => {
      var newArr = state.salesOrderList?.data?.filter((i) => i?.id !== payload?.soId);
      state.salesOrderList.data = newArr;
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
    ['salesorders/GetSalesOrders/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.salesOrderList = data;
      }
    },
    ['salesorders/GetSingleBillingAppointment/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singlebillAppointmentList = data?.data;
      }
    },
    ['salesorders/Deletesalesorders/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['salesorders/Cancelsalesorders/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.warn(data.message);
      }
    },
    ['salesorders/GetSinglesalesorders/fulfilled']: (state, { payload: { data, status } }) => {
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
    ['salesorders/GetRefrralsalesorders/fulfilled']: (state, { payload: { data, status } }) => {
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
    ['salesorders/GetApprovedServiceOrderView/fulfilled']: (state, { payload: { data, status } }) => {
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
    ['salesorders/Updatesalesorders/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleServiceOrderObj = null;
        toast.success(data.message);
      }
    },
    ['salesorders/OpeningBalanceApi/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['salesorders/ServiceOrderCustomers/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.serviceOrderCustomerList = data?.data;
      }
    },
    ['salesorders/ServiceOrderPatients/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.serviceOrderPatientList = data?.data;
      }
    },
    ['salesorders/SOApprovedPrint/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        // toast.success(data.message);
      }
    },
    ['salesorders/GetSOStaff/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.soStaffList = data?.data;
      }
    },
    ['salesorders/SOStaffSp/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.soStaffSpList = data?.data;
      }
    },
    ['salesorders/Createsalesorders/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['salesorders/CloseOrHoldsalesorders/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['salesorders/ReOpenResumesalesorders/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['salesorders/GetUnallocatedPayments/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.unallocatedPaymentList = data?.data?.filter((i) => i?.section !== 'Service Order Amount');
      }
    },
    ['salesorders/Amendsalesorders/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['salesorders/SOUnlinkReceipt/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['salesorders/SOUnlinkAdvancePayment/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['salesorders/GetSOConnections/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.soAdvanceConnections = data?.advance_conn;
        state.soApptConnections = data?.appt_conn;
        state.soInvConnections = data?.inv_conn;
        state.soPaymentsConnections = data?.rec_conn;
        state.soApprovalsConnections = data?.approval_conn;
      }
    },
    ['salesorders/GetCashCustomers/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.cashCustomerObj = data?.data;
      }
    },
  },
});

export const {
  handleSaleFilters,
  handleServiceOrderStatus,
  handlePrintObjectServiceOrderView,
  handleFetchObj,
  handleSOPatient,
  handleSOReset,
  handleUnallocateAmount,
  handleSOList,
  handleSOLinkedTranc,
  handleSODeleteItem,
  handleSOConnections,
} = SalesOrderSlice.actions;

export default SalesOrderSlice.reducer;
