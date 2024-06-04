import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const CustomerGroupsSlice = createSlice({
  name: 'customerGroups',
  initialState: {
    customersGroupList: [],
    customersParentGroupList: [],
    singleCustomerGroup: {},
  },
  reducers: {
    handleEdit: (state, action) => {
      state.singleCustomerGroup = action.payload;
    },
  },
  extraReducers: {
    ['customerGroups/GetCustomers/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.customersList = data;
      }
    },
    ['customerGroups/GetParentCustomerGroups/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        console.log('data?.data', data?.data)
        state.customersParentGroupList = data?.data;
      }
    },
    ['customerGroups/GetCustomerGroups/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.customersGroupList = data?.data;
      }
    },
    // ['customerGroups/GetParentCustomerGroups/fulfilled']: (state, { payload: { data, status } }) => {
    //   if (status === 200) {
    //     state.customersParentGroupList = data?.data;
    //   }
    // },
    ['customerGroups/AddCustomer/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['customerGroups/UpdateCustomerGroups/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['customerGroups/GetPTs/fulfilled']: (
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
    ['customerGroups/ChangeCustomerStatus/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['customerGroups/ViewCustomer/fulfilled']: (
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
    ['customerGroups/UpdateCustomer/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['customerGroups/DeleteCustomer/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['customerGroups/GetCustomerDocs/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.customerDocsList = data;
      }
    },
    ['customerGroups/AddCustomerDoc/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['customerGroups/UpdateCustomerDoc/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['customerGroups/DeleteCustomerGroups/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['customerGroups/DownloadCustomerDoc/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
  },
});

export const { handleEdit } = CustomerGroupsSlice.actions;

export default CustomerGroupsSlice.reducer;
