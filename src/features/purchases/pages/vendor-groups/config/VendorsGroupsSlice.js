import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const VendorsGroupsSlice = createSlice({
  name: 'vendorsGroups',
  initialState: {
    activityLogs: [],
  },
  reducers: {
    handleVendorList: (state, { payload }) => {
      var arr = state.vendorsList?.data?.filter((item) => item?.id !== payload.id);
      state.vendorsList = arr === undefined ? [] : arr;
    },
    handleCustomerGroupsActivityLogs: (state, { payload }) => {
      const arr = [...state.activityLogs];
      if (payload?.check === 'addUpdate') {
        const addOrReplace = (arr, newObj) => [...arr.filter((o) => o.id !== newObj.id), { ...newObj }];
        state.activityLogs = addOrReplace(arr, payload);
      } else {
        state.activityLogs = [];
      }
    },
  },
  extraReducers: {
    ['vendorsGroups/GetVendors/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.vendorsList = data;
      }
    },
    ['vendorsGroups/AddVendorGroup/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['vendorsGroups/UpdateVendorGroup/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['vendorsGroups/GetSingleVendor/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleVendor = data?.data;
      }
    },
    ['vendorsGroups/DeleteSingleVendorGroup/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
  },
});

export const { handleVendorList, handleCustomerGroupsActivityLogs } = VendorsGroupsSlice.actions;

export default VendorsGroupsSlice.reducer;
