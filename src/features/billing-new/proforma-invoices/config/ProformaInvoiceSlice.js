import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const ProformaInvoiceSlice = createSlice({
  name: 'billing',
  initialState: {
    proformaFilterObj: {
      start_point: 0,
      limit: 10,
      search: '',
      bill_type: '',
      patient_id: '',
      start_date: null,
      end_date: null,
      created_by_id: '',
      staff_id: '',
      code: '',
      approved_by_id: '',
      draft_number: '',
      invoice_number: '',
      status: '',
      appointment_number: '',
      business_unit_id: '',
      customer_id: '',
      insurance_id: '',
      credit_id: '',
      invoice_status: '',
      zatca_status: '',
    },
    performaInvoiceList: [],
    doctorStaffList: [],
    branchPractitionersList: [],
    PerformaInvoicesOrServicesList: [],
    PerformaInvIdsArr: [],
    singlePerformInvoice: null,
    PerformaCalcItemsList: [],
    PerformaInvoiceTotal: [],
    performaCustomersList: [],
    performaCreditList: [],
    performaInsList: [],
    performaStatus: false,
  },
  reducers: {
    handleProformaFilters: (state, { payload }) => {
      if (payload?.check === 'changeValue') {
        state.proformaFilterObj[payload?.name] = payload?.value;
      } else if (payload?.check === 'replaceObj') {
        state.proformaFilterObj = payload?.value;
      }
    },
    handlePerformaInvoice: (state, { payload }) => {
      if (payload.check === 'idsArr') {
        state.PerformaInvIdsArr = payload.idArr;
      } else if (payload.check === 'desc_item') {
        const newArr = [...state.PerformaCalcItemsList];
        newArr[payload.index].service_description_english = payload.newValue;
        state.PerformaCalcItemsList = newArr;
      } else if (payload.check === 'clear_table') {
        state.PerformaCalcItemsList = [];
        state.PerformaInvoiceTotal = null;
        state.PerformaInvIdsArr = [];
      }
    },
    handleAllCheckBox: (state, { payload }) => {
      var arr = [...state.pendingInvoiceList];
      arr?.map((item) => {
        item.checkbox_status = payload.value;
      });
      state.pendingInvoiceList = arr;
    },
    handlePerformaStatus: (state, { payload }) => {
      state.performaStatus = payload;
    },
  },
  extraReducers: {
    ['proformainvoices/GetSearchPatients/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.searchPatientList = data?.data;
      }
    },
    ['proformainvoices/PendingInvoiceBills/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.pendingInvoiceList = data?.data;
      }
    },
    ['proformainvoices/BUStaff/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.pendingInvoiceList = data?.data;
      }
    },
    ['proformainvoices/PatientBillInsurance/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.patientBillInsurancePolicyObj = data?.data;
      }
    },
    ['proformainvoices/GetPerformaInvoices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.performaInvoiceList = data;
      }
    },
    ['proformainvoices/GetDoctorStaff/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.doctorStaffList = data;
      }
    },
    ['proformainvoices/GetBranchPractitioners/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.branchPractitionersList = data?.data;
      }
    },
    ['proformainvoices/GetPerformaInvoicesOrServices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.PerformaInvoicesOrServicesList = data?.data;
      }
    },
    ['proformainvoices/creditCompanyInPerforma/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.performaCreditList = data?.data;
      }
    },
    ['proformainvoices/insCompanyInPerforma/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.performaInsList = data?.data;
      }
    },
    ['proformainvoices/CreatePerformaTaxInvoice/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['proformainvoices/PerformaCalcApi/fulfilled']: (
      state,
      {
        payload: {
          data: { data },
          status,
        },
      }
    ) => {
      if (status === 200) {
        state.PerformaCalcItemsList = data?.invoice_service;
        state.PerformaInvoiceTotal = {
          gross_amount: data?.gross_amount,
          discount_amount: data?.discount_amount,
          net_before_vat: data?.net_before_vat,
          tax: data?.tax,
          net_amount: data?.net_amount,
          co_insurance: data?.co_insurance,
          vat_on_co_insurance: data?.vat_on_co_insurance,
          citizen_vat_exemption: data?.citizen_vat_exemption,
          insurance_credit_receivable: data?.insurance_credit_receivable,
          vat_on_insurance_credit_receivable: data?.vat_on_insurance_credit_receivable,
          vat_exemption_insurance_credit_receivable: data?.vat_exemption_insurance_credit_receivable,
          net_insurance_credit_receivable: data?.net_insurance_credit_receivable,
        };
      }
    },
  },
});

export const { handleProformaFilters, handlePerformaInvoice, handleAllCheckBox, handlePerformaStatus } =
  ProformaInvoiceSlice.actions;

export default ProformaInvoiceSlice.reducer;
