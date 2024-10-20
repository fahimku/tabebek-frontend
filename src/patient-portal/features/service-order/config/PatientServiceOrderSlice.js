import { createSlice } from '@reduxjs/toolkit';

const PatientServiceOrderSlice = createSlice({
  name: 'PatientServiceOrder',
  initialState: {
    serviceOrderList: [],
    viewServiceOrderList: null,

    patientSoFilters: {
      search: '', // empty for the time
      patient_id: '',
      end_date: '',
      start_date: '',
      staff_id: '', // need to confirm
      bill_type: '', //static cash
      code: '', //input field
      order_number: '', //input field
      status: '', // all besite draft
      appointment_number: '', //input field
      business_unit_id: '', // drop down as we did
    },
  },
  reducers: {
    handlePatientSoFilter: (state, { payload }) => {
      state.patientSoFilters[payload.check] = payload.value;
    },
    handlePatientSoResetFilter: (state) => {
      state.patientSoFilters = {
        search: '', // empty for the time
        patient_id: '',
        end_date: '',
        start_date: '',
        staff_id: '', // need to confirm
        bill_type: '', //static cash
        code: '', //input field
        order_number: '', //input field
        status: '', // all besite draft
        appointment_number: '', //input field
        business_unit_id: '', // drop down as we did
      };
    },
  },
  extraReducers: {
    ['PatientServiceOrder/GetServiceOrders/fulfilled']: (state, { payload: { data } }) => {
      if (data.success) {
        state.serviceOrderList = data?.data;
      }
    },
    ['PatientServiceOrder/ViewSoReceipt/fulfilled']: (state, { payload: { data } }) => {
      if (data.success) {
        state.viewSoPayment = data?.data;
      }
    },

    ['PatientServiceOrder/ViewPayReceipt/fulfilled']: (state, { payload: { data } }) => {
      if (data.success) {
        state.viewPayPayment = data?.data;
      }
    },
    ['PatientServiceOrder/ViewReceipt/fulfilled']: (state, { payload: { data } }) => {
      if (data.success) {
        state.viewReceiptPayment = data?.data;
      }
    },
  },
});

export const { handlePatientSoFilter, handlePatientSoResetFilter } = PatientServiceOrderSlice.actions;

export default PatientServiceOrderSlice.reducer;
