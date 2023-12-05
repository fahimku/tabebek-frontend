import { createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";

const CustomerSlice = createSlice({
  name: "customers",
  initialState: {
    customersList: [],
    customerPTList: [],
    singleCustomer: {},
    customerDocsList: [],
  },
  reducers: {
    // handlePackageClone: (state, action) => {
    //   state.isPackageClone = action.payload;
    // },
  },
  extraReducers: {
    ["customers/GetCustomers/fulfilled"]: (
      state,
      { payload: { data, status } }
    ) => {
      if (status === 200) {
        state.customersList = data;
      }
    },
    ["customers/AddCustomer/fulfilled"]: (
      state,
      { payload: { data, status } }
    ) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ["customers/GetPTs/fulfilled"]: (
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
    ["customers/ChangeCustomerStatus/fulfilled"]: (
      state,
      { payload: { data, status } }
    ) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ["customers/ViewCustomer/fulfilled"]: (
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
    ["customers/UpdateCustomer/fulfilled"]: (
      state,
      { payload: { data, status } }
    ) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ["customers/DeleteCustomer/fulfilled"]: (
      state,
      { payload: { data, status } }
    ) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ["customers/GetCustomerDocs/fulfilled"]: (
      state,
      { payload: { data, status } }
    ) => {
      if (status === 200) {
        state.customerDocsList = data;
      }
    },
    ["customers/AddCustomerDoc/fulfilled"]: (
      state,
      { payload: { data, status } }
    ) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ["customers/UpdateCustomerDoc/fulfilled"]: (
      state,
      { payload: { data, status } }
    ) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ["customers/DeleteCustomerDoc/fulfilled"]: (
      state,
      { payload: { data, status } }
    ) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ["customers/DownloadCustomerDoc/fulfilled"]: (
      state,
      { payload: { data, status } }
    ) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
  },
});

export const { handlePackageClone } = CustomerSlice.actions;

export default CustomerSlice.reducer;
