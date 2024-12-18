import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const VendorSlice = createSlice({
  name: 'vendors',
  initialState: {
    vendorsList: [],
    activityLogs: [],
    singleVendor: {},
  },
  reducers: {
    handleVendorList: (state, { payload }) => {
      var arr = state.vendorsList?.data?.filter((item) => item?.id !== payload.id);
      state.vendorsList = arr === undefined ? [] : arr;
    },
    handleVendorActivityLogs: (state, { payload }) => {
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
    ['vendors/GetVendors/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.vendorsList = data;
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

export const { handleVendorList, handleVendorActivityLogs } = VendorSlice.actions;

export default VendorSlice.reducer;
