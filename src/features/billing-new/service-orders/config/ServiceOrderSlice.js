import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const ServiceOrderSlice = createSlice({
  name: 'serviceorder',
  initialState: {
    serviceOrderList: [],
    singlebillAppointmentList: [],
    serviceOrderStatus: false,
  },
  reducers: {
    handleServiceOrderStatus: (state, { payload }) => {
      state.serviceOrderStatus = payload;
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
        state.singleServiceOrderObj = data?.data;
      }
    },
    ['serviceorder/GetApprovedServiceOrderView/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleServiceOrderObj = data?.data;
      }
    },
    ['serviceorder/UpdateServiceOrder/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['serviceorder/OpeningBalanceApi/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
  },
});

export const { handleServiceOrderStatus } = ServiceOrderSlice.actions;

export default ServiceOrderSlice.reducer;
