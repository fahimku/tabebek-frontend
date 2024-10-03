import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import { invoiceCreditItemsCalc } from 'src/utils/billingCalculations';

const PatientInvoiceSlice = createSlice({
  name: 'PatientInvoice',
  initialState: {
    invoiceList: [],
    singleInvoiceObj: null,
    patientInvoiceFilters: {
      business_unit_id: '',
      invoice_number: '', // text field
      search: '',
      bill_type: '',
      start_date: '',
      end_date: '',
      patient_id: '',
      paid_status: '',
      appointment_number: '',
    },
    selectedInvServices: [],
    allInvServices: [],
    invFooterObj: null,
  },
  reducers: {
    handlePatientInvoiceFilter: (state, { payload }) => {
      state.patientInvoiceFilters[payload.check] = payload.value;
    },
    handleSingleInvoiceObj: (state, { payload }) => {
      state.singleInvoiceObj = payload;
    },
    handlePtInvPkgServices: (state, { payload }) => {
      if (payload?.check === 'calc') {
        var arr = [...state?.selectedInvServices];
        if (payload?.billType === 'Cash') {
          const { newArr, footerObj } = cashItemsCalculation(arr, payload?.c_id);
          state.selectedInvServices = newArr;
          state.invFooterObj = footerObj;
        }
      } else if (payload?.check === 'empty') {
        state.selectedInvServices = [];
        state.invFooterObj = null;
      } else if (payload?.check === 'list') {
        state.selectedInvServices = payload?.newList;
        state.invFooterObj = payload?.newObj;
      } else if (payload?.check === 'onlyList') {
        state.selectedInvServices = payload?.newList;
      }
    },
    handlePatientInvoiceResetFilter: (state) => {
      state.patientInvoiceFilters = {
        business_unit_id: '',
        invoice_number: '', // text field
        search: '',
        bill_type: '',
        start_date: '',
        end_date: '',
        patient_id: '',
        paid_status: '',
        appointment_number: '',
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

export const {
  handlePatientInvoiceFilter,
  handlePtInvPkgServices,
  handleSingleInvoiceObj,
  handlePatientInvoiceResetFilter,
} = PatientInvoiceSlice.actions;

export default PatientInvoiceSlice.reducer;
