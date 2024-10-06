import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const PatientPaymentsSlice = createSlice({
  name: 'PatientPayment',
  initialState: {
    paymentList: [],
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
  },
});

export const { handlePatientPaymentFilter, handlePatientPaymentResetFilter } = PatientPaymentsSlice.actions;

export default PatientPaymentsSlice.reducer;
