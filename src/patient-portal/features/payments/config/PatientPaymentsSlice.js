import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const PatientPaymentsSlice = createSlice({
  name: 'PatientPayment',
  initialState: {
    paymentList: [],
    viewSoPayment: null,
    viewReceiptPayment: null,
    viewPayPayment: null,
    patientPaymentFilters: {
      start_date: null,
      end_date: null,
      receipt_number: '',
      business_unit_id: '',
    },
  },
  reducers: {
    handlePatientPaymentFilter: (state, { payload }) => {
      state.patientPaymentFilters[payload.check] = payload.value;
    },
    handlePatientPaymentResetFilter: (state) => {
      state.patientPaymentFilters = {
        start_date: null,
        end_date: null,
        receipt_number: '',
        business_unit_id: '',
      };
    },
  },
  extraReducers: {
    ['PatientPayment/GetReceipts/fulfilled']: (state, { payload: { data } }) => {
      if (data.success) {
        state.paymentList = data?.data;
      }
    },
    ['PatientPayment/ViewSoReceipt/fulfilled']: (state, { payload: { data } }) => {
      if (data.success) {
        state.viewSoPayment = data?.data;
      }
    },

    ['PatientPayment/ViewPayReceipt/fulfilled']: (state, { payload: { data } }) => {
      if (data.success) {
        state.viewPayPayment = data?.data;
      }
    },
    ['PatientPayment/ViewReceipt/fulfilled']: (state, { payload: { data } }) => {
      if (data.success) {
        state.viewReceiptPayment = data?.data;
      }
    },
  },
});

export const { handlePatientPaymentFilter, handlePatientPaymentResetFilter } = PatientPaymentsSlice.actions;

export default PatientPaymentsSlice.reducer;
