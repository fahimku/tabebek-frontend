import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const VendorSlice = createSlice({
  name: 'vendors',
  initialState: {
    vendorsList: [],
    singleVendor: {},
  },
  reducers: {
    handleVendorList: (state, { payload }) => {
      var arr = state.vendorsList?.data?.filter((item) => item?.id !== payload.id);
      state.vendorsList = arr === undefined ? [] : arr;
    },
  },
  extraReducers: {
    ['vendors/GetVendors/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.vendorsList = data?.data;
      }
    },
    ['vendors/AddVendors/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['vendors/UpdateVendors/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['vendors/GetSingleVendor/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleVendor = data?.data;
      }
    },
    ['vendors/DeleteSingleVendor/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
  },
});

export const { handleVendorList } = VendorSlice.actions;

export default VendorSlice.reducer;
