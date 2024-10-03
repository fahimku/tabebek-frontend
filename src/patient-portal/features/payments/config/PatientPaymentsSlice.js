import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const PatientPaymentsSlice = createSlice({
  name: 'PatientPayment',
  initialState: {
    paymentList: [],
    patientInvoiceFilters: {
      start_date: null,
      end_date: null,
      receipt_number: '',
      business_unit_id: '',
    },
  },
  reducers: {
    handlePatientPaymentFilter: (state, { payload }) => {
      state.patientInvoiceFilters[payload.check] = payload.value;
    },
    handlePatientPaymentResetFilter: (state) => {
      state.patientInvoiceFilters = {
        start_date: null,
        end_date: null,
        receipt_number: '',
        business_unit_id: '',
      };
    },
  },
  extraReducers: {
    ['PatientInvoice/GetInvoices/fulfilled']: (state, { payload: { data } }) => {
      if (data.success) {
        state.invoiceList = data?.data;
      }
    },
    ['PatientInvoice/GetBusinessUnitList/fulfilled']: (state, { payload: { data } }) => {
      if (data.success) {
        state.businessUnitList = data?.data;
      } else {
        toast.error(data?.message);
      }
    },
  },
});

export const { handlePatientPaymentFilter, handlePatientPaymentResetFilter } = PatientPaymentsSlice.actions;

export default PatientPaymentsSlice.reducer;
