import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const CustomerSlice = createSlice({
  name: 'customers',
  initialState: {
    customersList: [],
    customerPTList: [],
    singleCustomer: {},
    customerDocsList: [],
    customerFilters: {
      search: '',
      customer_code: '',
      status: '',
      customer_status: '',
      customer_type: '',
      customer_group_id: '',
    },
    CLFilters: {
      business_unit_id: '77',
      start_date: null,
      end_date: null,
      patient_id: '',
      account_id: '',
      transaction_number: '',
      party_type: '',
      party_id: '',
      status: '',
    },
    customerLedgerList: [],
  },
  reducers: {
    handleCLedgerFilters(state, { payload }) {
      state.CLFilters = payload;
    },
    handleCustomerFilters: (state, action) => {
      state.customerFilters[action.payload.check] = action.payload.value;
    },
    resetFilters: (state) => {
      state.customerFilters = {
        search: '',
        customer_code: '',
        status: '',
        customer_status: '',
        customer_type: '',
        customer_group_id: '',
      };
    },
  },
  extraReducers: {
    ['customers/GetCustomers/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.customersList = data;
      }
    },
    ['customers/AddCustomer/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['customers/GetPTs/fulfilled']: (
      state,
      {
        payload: {
          data: { data },
          status,
        },
      }
    ) => {
      if (status === 200) {
        state.customerPTList = data;
      }
    },
    ['customers/ChangeCustomerStatus/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['customers/ViewCustomer/fulfilled']: (
      state,
      {
        payload: {
          data: { data },
          status,
        },
      }
    ) => {
      if (status === 200) {
        state.singleCustomer = data;
      }
    },
    ['customers/UpdateCustomer/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['customers/DeleteCustomer/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['customers/GetCustomerDocs/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.customerDocsList = data;
      }
    },
    ['customers/AddCustomerDoc/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['customers/UpdateCustomerDoc/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['customers/DeleteCustomerDoc/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['customers/DownloadCustomerDoc/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['customers/StoreCustomerContact/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['customers/StoreCustomerTax/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['customers/GetCustomerLedger/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.customerLedgerList = [...data?.data, { ...data?.calculation, total: 'Total' }];
      }
    },
  },
});

export const { handleCLedgerFilters, handleCustomerFilters, resetFilters } = CustomerSlice.actions;

export default CustomerSlice.reducer;
