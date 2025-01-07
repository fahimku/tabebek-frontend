import { createSlice } from '@reduxjs/toolkit';

const SalesInvoiceSlice = createSlice({
  name: 'salesInvoice',
  initialState: {
    invFilterObj: {
      start_point: 0,
      limit: 10,
      invoice_number: '',
      search: '',
      bill_type: '',
      start_date: null,
      end_date: null,
      patient_id: '',
      staff_id: '',
      draft_number: '',
      created_by_id: '',
      approved_by_id: '',
      invoice_status: '',
      appointment_number: '',
      business_unit_id: '',
    },
    invoiceList: [],
    buUserList: [],
    selectedInvsList: [],
    proformaInvoices: [],
    salesFooterObj: {
      gross_amount: 0,
      discount_amount: 0,
      net_before_vat: 0,
      tax: 0,
      co_insurance: 0,
      vat_on_co_insurance: 0,
      vat_exemption_co_insurance: 0,
      insurance_credit_receivable: 0,
      vat_on_insurance_credit_receivable: 0,
      vat_exemption_insurance_credit_receivable: 0,
      net_insurance_credit_receivable: 0,
    },
    saleInvStatus: false,
    isSaleInvLoading: false,
  },
  reducers: {
    handleInvFilters: (state, { payload }) => {
      if (payload?.check === 'CHANGE_VALUE') {
        state.invFilterObj[payload?.name] = payload?.value;
      } else if (payload?.check === 'REPLACE_OBJ') {
        state.invFilterObj = payload?.value;
      }
    },
    handleInvPatientObj: (state, { payload }) => {
      if (payload.check === 'obj') {
        state.invoicePatientObj = payload;
      } else if (payload.check === 'reset') {
        state.invoicePatientObj = payload;
      } else {
        console.log('something went wrong.');
      }
    },
    handleInvActivityLogs: (state, { payload }) => {
      const arr = [...state.invActivityLogArr];
      if (payload.check === 'addUpdate') {
        const addOrReplace = (arr, newObj) => [...arr.filter((o) => o.id !== newObj.id), { ...newObj }];
        state.invActivityLogArr = addOrReplace(arr, payload);
      } else {
        state.invActivityLogArr = [];
      }
    },
    handleSaleInvStatus: (state, { payload }) => {
      state.saleInvStatus = payload;
    },
    setSaleInvLoading: (state, { payload }) => {
      state.isSaleInvLoading = payload;
    },
    handleAllCheckBox: (state, { payload }) => {
      var arr = [...state.pendingInvoiceList];
      arr?.map((item) => {
        item.checkbox_status = payload.value;
      });
      state.pendingInvoiceList = arr;
    },
    handleSalesInvTableData: (state, { payload }) => {
      if (payload.check === 'add') {
        state.selectedInvsList = [...state.selectedInvsList, payload.newobj];
      } else if (payload.check === 'proformaItem') {
        var invObj = {
          gross_amount: 0,
          discount_amount: 0,
          net_before_vat: 0,
          tax: 0,
          co_insurance: 0,
          vat_on_co_insurance: 0,
          vat_exemption_co_insurance: 0,
          insurance_credit_receivable: 0,
          vat_on_insurance_credit_receivable: 0,
          vat_exemption_insurance_credit_receivable: 0,
          net_insurance_credit_receivable: 0,
        };
        var creditNoteObj = {
          gross_amount: 0,
          discount_amount: 0,
          net_before_vat: 0,
          tax: 0,
          co_insurance: 0,
          vat_on_co_insurance: 0,
          vat_exemption_co_insurance: 0,
          insurance_credit_receivable: 0,
          vat_on_insurance_credit_receivable: 0,
          vat_exemption_insurance_credit_receivable: 0,
          net_insurance_credit_receivable: 0,
        };
        var finalObj = {
          quantity: 1,
          gross_amount: 0,
          discount_amount: 0,
          net_before_vat: 0,
          tax: 0,
          co_insurance: 0,
          vat_on_co_insurance: 0,
          vat_exemption_co_insurance: 0,
          insurance_credit_receivable: 0,
          vat_on_insurance_credit_receivable: 0,
          vat_exemption_insurance_credit_receivable: 0,
          net_insurance_credit_receivable: 0,
        };
        payload?.pArr?.map((item) => {
          // inv calc.
          invObj.gross_amount += item?.gross_amount || 0;
          invObj.discount_amount += item?.discount_amount || 0;
          invObj.net_before_vat += item?.net_before_vat || 0;
          invObj.tax += item?.tax || 0;
          invObj.co_insurance += item?.cash_invoice?.co_insurance || 0;
          invObj.vat_on_co_insurance += item?.cash_invoice?.vat_on_co_insurance || 0;
          invObj.vat_exemption_co_insurance += item?.cash_invoice?.citizen_vat_exemption || 0;
          invObj.insurance_credit_receivable += item?.receivable_amount || 0;
          invObj.vat_on_insurance_credit_receivable += item?.vat_amount || 0;
          invObj.vat_exemption_insurance_credit_receivable += item?.vat_exemption_amount || 0;
          invObj.net_insurance_credit_receivable += item?.net_receivable || 0;
          // credit note calc.
          creditNoteObj.gross_amount += item?.credit_note?.gross_amount || 0;
          creditNoteObj.discount_amount += item?.credit_note?.discount_amount || 0;
          creditNoteObj.net_before_vat += item?.credit_note?.net_before_vat || 0;
          creditNoteObj.tax += item?.credit_note?.tax || 0;
          creditNoteObj.co_insurance += item?.cash_credit_note?.co_insurance || 0;
          creditNoteObj.vat_on_co_insurance += item?.cash_credit_note?.vat_on_co_insurance || 0;
          creditNoteObj.vat_exemption_co_insurance += item?.cash_credit_note?.citizen_vat_exemption || 0;
          creditNoteObj.insurance_credit_receivable += item?.insurance_credit_note?.receivable_amount || 0;
          creditNoteObj.vat_on_insurance_credit_receivable += item?.insurance_credit_note?.vat_amount || 0;
          creditNoteObj.vat_exemption_insurance_credit_receivable +=
            item?.insurance_credit_note?.vat_exemption_amount || 0;
          creditNoteObj.net_insurance_credit_receivable += item?.insurance_credit_note?.net_receivable || 0;
        });

        // final calc.
        finalObj.gross_amount = invObj.gross_amount - creditNoteObj.gross_amount;
        finalObj.discount_amount = invObj.discount_amount - creditNoteObj.discount_amount;
        finalObj.net_before_vat = invObj.net_before_vat - creditNoteObj.net_before_vat;
        finalObj.tax = invObj.tax - creditNoteObj.tax;
        finalObj.co_insurance = invObj.co_insurance - creditNoteObj.co_insurance;
        finalObj.vat_on_co_insurance = invObj.vat_on_co_insurance - creditNoteObj.vat_on_co_insurance;
        finalObj.vat_exemption_co_insurance =
          invObj.vat_exemption_co_insurance - creditNoteObj.vat_exemption_co_insurance;
        finalObj.insurance_credit_receivable =
          invObj.insurance_credit_receivable - creditNoteObj.insurance_credit_receivable;
        finalObj.vat_on_insurance_credit_receivable =
          invObj.vat_on_insurance_credit_receivable - creditNoteObj.vat_on_insurance_credit_receivable;
        finalObj.vat_exemption_insurance_credit_receivable =
          invObj.vat_exemption_insurance_credit_receivable - creditNoteObj.vat_exemption_insurance_credit_receivable;
        finalObj.net_insurance_credit_receivable =
          invObj.net_insurance_credit_receivable - creditNoteObj.net_insurance_credit_receivable;

        var finalarr = [...state.selectedInvsList, finalObj];
        finalarr?.map((item) => {
          state.salesFooterObj.quantity += item?.quantity || 0;
          state.salesFooterObj.gross_amount += item?.gross_amount || 0;
          state.salesFooterObj.discount_amount += item?.discount_amount || 0;
          state.salesFooterObj.net_before_vat += item?.net_before_vat || 0;
          state.salesFooterObj.tax += item?.tax || 0;
          state.salesFooterObj.co_insurance += item?.co_insurance || 0;
          state.salesFooterObj.vat_on_co_insurance += item?.vat_on_co_insurance || 0;
          state.salesFooterObj.vat_exemption_co_insurance += item?.vat_exemption_co_insurance || 0;
          state.salesFooterObj.insurance_credit_receivable += item?.insurance_credit_receivable || 0;
          state.salesFooterObj.vat_on_insurance_credit_receivable += item?.vat_on_insurance_credit_receivable || 0;
          state.salesFooterObj.vat_exemption_insurance_credit_receivable +=
            item?.vat_exemption_insurance_credit_receivable || 0;
          state.salesFooterObj.net_insurance_credit_receivable += item?.net_insurance_credit_receivable || 0;
        });
        state.selectedInvsList = finalarr;
      } else if (payload.check === 'reset') {
        state.selectedInvsList = [];
      }
    },
  },
  extraReducers: {
    ['salesInvoice/GetNewInvoices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.invoiceList = data;
      }
    },
    ['salesInvoice/GetBuUsers/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.buUserList = data?.data;
      }
    },
    ['salesInvoice/GetProformaInvoices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.proformaInvoices = data?.data;
      }
    },
    ['salesInvoice/DraftTaxInvoice/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
  },
});

export const {
  handleInvFilters,
  handleInvPatientObj,
  handleInvActivityLogs,
  handleSaleInvStatus,
  handleAllCheckBox,
  handleSalesInvTableData,
} = SalesInvoiceSlice.actions;

export default SalesInvoiceSlice.reducer;
