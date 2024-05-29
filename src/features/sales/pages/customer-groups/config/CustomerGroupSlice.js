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
        state.customersParentGroupList = data?.data || [];
      }
    },
    ['customerGroups/GetCustomerGroups/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.customersGroupList = data?.data;
      }
    },

    ['customerGroups/AddCustomerGroup/fulfilled']: (state, { payload: { data, status } }) => {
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

    ['customerGroups/DeleteCustomerGroups/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
  },
});

export const { handleEdit } = CustomerGroupsSlice.actions;

export default CustomerGroupsSlice.reducer;
