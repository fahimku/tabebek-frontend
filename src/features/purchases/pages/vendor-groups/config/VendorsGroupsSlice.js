import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const VendorsGroupsSlice = createSlice({
  name: 'vendorsGroups',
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
    ['vendorsGroups/GetVendors/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.vendorsList = data;
      }
    },
    ['vendorsGroups/AddVendors/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['vendorsGroups/UpdateVendors/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['vendorsGroups/GetSingleVendor/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleVendor = data?.data;
      }
    },
    ['vendorsGroups/DeleteSingleVendor/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
  },
});

export const { handleVendorList } = VendorsGroupsSlice.actions;

export default VendorsGroupsSlice.reducer;
