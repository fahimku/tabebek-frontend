import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const ServiceOrderSlice = createSlice({
  name: 'serviceorder',
  initialState: {
    serviceOrderList: [],
    singlebillAppointmentList: [],
    serviceOrderStatus: false,
    footerTotalObj: null,
    servicePkgList: [],
    serviceOrderCustomerList: [],
    serviceOrderPatientList: [],
    singleServiceOrderObj: null,
    serviceOrderSpList: [],
    serviceOrderSubSpList: [],
    serviceOrderDoctorList: [],
  },
  reducers: {
    handleServiceOrderStatus: (state, { payload }) => {
      state.serviceOrderStatus = payload;
    },
    handleServiceOrderCalcArr: (state, { payload }) => {
      state.footerTotalObj = payload?.fObj;
      state.servicePkgList = payload?.sArr;
    },
    handleSOSubSpList: (state, { payload }) => {
      if (payload) {
        state.serviceOrderSubSpList = payload;
      }
    },
    handleSODocList: (state, { payload }) => {
      state.serviceOrderDoctorList = payload;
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
    ['serviceorder/ServiceOrderCustomers/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.serviceOrderCustomerList = data?.data;
      }
    },
    ['serviceorder/ServiceOrderPatients/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.serviceOrderPatientList = data?.data;
      }
    },
    ['serviceorder/SOApprovedPrint/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        // toast.success(data.message);
      }
    },
    ['serviceorder/GetServiceOrderSpeciality/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.serviceOrderSpList = data?.data;
      }
    },
    ['serviceorder/GetServiceOrderDoctors/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.serviceOrderDoctorList = data?.data;
      }
    },
    ['serviceorder/CreateServiceOrder/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['serviceorder/CloseOrHoldServiceOrder/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['serviceorder/ReOpenResumeServiceOrder/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
  },
});

export const { handleServiceOrderStatus, handleServiceOrderCalcArr, handleSOSubSpList, handleSODocList } =
  ServiceOrderSlice.actions;

export default ServiceOrderSlice.reducer;
