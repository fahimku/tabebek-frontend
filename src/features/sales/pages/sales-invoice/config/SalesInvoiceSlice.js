import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import { cashSalesItemsCalc } from '../utills';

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
      section: '',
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
      net_amount: 0,
    },
    saleInvStatus: false,
    isSaleInvLoading: false,
    saleInvIds: [],
    taxInvObj: null,
    globalSalesServices: [],
    salesWarehousList: [],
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
      } else if (payload.check === 'add_service') {
        var arr = [...state.selectedInvsList];
        const sIndex = arr.findIndex((item) => item?.code === payload?.newobj?.code && item?.type === 'Service');
        if (sIndex > -1) arr[sIndex].quantity++;
        else {
          arr.push({
            ...payload?.newobj,
            quantity: 1,
            actual_quantity: 1,
            discount_type: payload?.newobj?.discount_type || '%',
            type: 'Service',
          });
        }
        state.selectedInvsList = arr;
      } else if (payload?.check === 'add_product') {
        var arr = [...state.selectedInvsList];
        var findOne = payload?.newobj?.unit_types?.find((j) => j?.unit_type === payload?.newobj?.unit_type);
        arr.push({
          ...payload?.newobj,
          quantity: 1,
          actual_quantity: 1,
          unit_type: findOne,
          price: findOne?.price,
          warehouse_id: null,
          discount_type: payload?.newobj?.discount_type || '%',
          type: 'Product',
        });
        state.selectedInvsList = arr;
      } else if (payload.check === 'desc') {
        state.selectedInvsList[payload.index].english_description = payload.value || '';
      } else if (payload.check === 'price') {
        state.selectedInvsList[payload.index].price = payload.value || '';
      } else if (payload.check === 'qty') {
        state.selectedInvsList[payload.index].quantity = payload.value || '';
      } else if (payload?.check === 'disc_type') {
        state.selectedInvsList[payload.index].discount_type = payload.value || '';
      } else if (payload?.check === 'disc') {
        state.selectedInvsList[payload.index].discount = payload.value || '';
      } else if (payload?.check === 'disc_amt') {
        var newObj = state.selectedInvsList[payload.index];
        state.selectedInvsList[payload.index].discount_amount = payload.value || '';
        const discPercent = Number(payload.value) / (Number(newObj?.price) * Number(newObj?.quantity));
        state.selectedInvsList[payload.index].discount = (discPercent * 100).toFixed(2);
      } else if (payload?.check === 'unit_type') {
        state.selectedInvsList[payload.index].unit_type = payload.value || '';
      } else if (payload?.check === 'invWarehouse') {
        state.selectedInvsList[payload.index].warehouse_id = payload?.value;
      } else if (payload?.check === 'updateListWarehouse') {
        var arr = [...(state?.selectedInvsList || [])];
        arr?.map((item, index) => {
          if (item?.type === 'Product') {
            const findone = item?.product_warehouse?.find((i) => i?.warehouse_id == payload?.value?.id);
            arr[index].warehouse_id = findone;
            arr[index].quantity = findone?.product_quantity;
          }
        });
        state.selectedInvsList = arr;
      } else if (payload.check === 'salesCalc') {
        var arr = [...state?.selectedInvsList];
        if (payload.companyType === 'Cash') {
          const { newArr, footerObj } = cashSalesItemsCalc(arr, payload?.type);
          state.selectedInvsList = newArr;
          state.salesFooterObj = footerObj;
          // const { glList } = handleProductGL(newArr);
          // const { ledgerEntries } = cashInvGE(state.SOInvData?.cusotmers, footerObj);
          // state.invLedger = [...glList, ...ledgerEntries];
        }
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
          // new parameters
          patient_vat_amount: 0,
          net_patient_share: 0,
          ins_credit_vat_amount: 0,
          net_ins_credit_share: 0,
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
          // new parameters
          patient_vat_amount: 0,
          net_patient_share: 0,
          ins_credit_vat_amount: 0,
          net_ins_credit_share: 0,
        };
        var finalObj = {
          id: '',
          english_description: 'Medical Service',
          price: 0,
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
          net_amount: 0,
          // new parameters
          patient_vat_amount: 0,
          net_patient_share: 0,
          ins_credit_vat_amount: 0,
          net_ins_credit_share: 0,
        };
        var idsArr = [];
        payload?.pArr?.map((item) => {
          idsArr.push(item?.brach_invoice_id);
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
          // creditNoteObj.gross_amount += item?.credit_note?.gross_amount || 0;
          // creditNoteObj.discount_amount += item?.credit_note?.discount_amount || 0;
          // creditNoteObj.net_before_vat += item?.credit_note?.net_before_vat || 0;
          // creditNoteObj.tax += item?.credit_note?.tax || 0;
          // creditNoteObj.co_insurance += item?.cash_credit_note?.co_insurance || 0;
          // creditNoteObj.vat_on_co_insurance += item?.cash_credit_note?.vat_on_co_insurance || 0;
          // creditNoteObj.vat_exemption_co_insurance += item?.cash_credit_note?.citizen_vat_exemption || 0;
          // creditNoteObj.insurance_credit_receivable += item?.insurance_credit_note?.receivable_amount || 0;
          // creditNoteObj.vat_on_insurance_credit_receivable += item?.insurance_credit_note?.vat_amount || 0;
          // creditNoteObj.vat_exemption_insurance_credit_receivable +=
          //   item?.insurance_credit_note?.vat_exemption_amount || 0;
          // creditNoteObj.net_insurance_credit_receivable += item?.insurance_credit_note?.net_receivable || 0;
        });

        var fPrice = invObj?.gross_amount - creditNoteObj?.gross_amount;
        var fDiscAmt = invObj?.discount_amount - creditNoteObj?.discount_amount;
        var netBeforeVat = invObj?.net_before_vat - creditNoteObj?.net_before_vat;
        var fTax = invObj?.tax - creditNoteObj?.tax;
        // patient calc.
        var fCoIns = invObj?.co_insurance - creditNoteObj?.co_insurance;
        var coInsVat = invObj?.vat_on_co_insurance - creditNoteObj?.vat_on_co_insurance;
        var coInsExmptVat = invObj?.vat_exemption_co_insurance - creditNoteObj?.vat_exemption_co_insurance;
        // ins || credit calc.
        var fInsCrdtVatRec = invObj?.insurance_credit_receivable - creditNoteObj?.insurance_credit_receivable;
        var insCrdtVat = invObj?.vat_on_insurance_credit_receivable - creditNoteObj?.vat_on_insurance_credit_receivable;
        var insCrdtExmptVat =
          invObj?.vat_exemption_insurance_credit_receivable - creditNoteObj?.vat_exemption_insurance_credit_receivable;
        var fNetInsCrdtRec = invObj?.net_insurance_credit_receivable - creditNoteObj?.net_insurance_credit_receivable;
        // new parameters
        var fNetPShare = fCoIns + coInsVat - coInsExmptVat;
        var fNetInsCrdtShare = fInsCrdtVatRec + insCrdtVat - insCrdtExmptVat;
        // net amount
        var fNetAmt = fNetPShare + fNetInsCrdtShare;
        // console.log({
        //   fCoIns,
        //   coInsVat,
        //   coInsExmptVat,
        //   fInsCrdtVatRec,
        //   insCrdtVat,
        //   insCrdtExmptVat,
        // });

        // final calc.
        finalObj.english_description = 'Medical Service';
        finalObj.price = fPrice;
        finalObj.gross_amount = fPrice;
        finalObj.discount_amount = fDiscAmt;
        finalObj.net_before_vat = netBeforeVat;
        finalObj.tax = fTax;
        // patient calc.
        finalObj.co_insurance = fCoIns;
        finalObj.vat_on_co_insurance = coInsVat;
        finalObj.vat_exemption_co_insurance = coInsExmptVat;
        // ins || credit calc.
        finalObj.insurance_credit_receivable = fInsCrdtVatRec;
        finalObj.vat_on_insurance_credit_receivable = insCrdtVat;
        finalObj.vat_exemption_insurance_credit_receivable = insCrdtExmptVat;
        finalObj.net_insurance_credit_receivable = fNetInsCrdtRec;
        finalObj.net_amount = fNetAmt; // net_patient_share + net_ins_credit_share
        // new parameters
        finalObj.patient_vat_amount = coInsVat;
        finalObj.net_patient_share = fNetPShare; // patient_share + patient_vat_amount+ - vat_exemption
        finalObj.ins_credit_vat_amount = insCrdtVat;
        finalObj.net_ins_credit_share = fNetInsCrdtShare; // credit_insurance_share+ ins_credit_vat_amount - ins_credit_vat_exempt

        var finalarr = [finalObj];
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
          state.salesFooterObj.net_amount += item?.net_amount || 0;
        });
        state.selectedInvsList = finalarr;
        state.saleInvIds = idsArr;
      } else if (payload.check === 'delete') {
        var newArr = state.selectedInvsList?.filter((_, index) => index !== payload?.index);
        state.selectedInvsList = newArr;
      } else if (payload.check === 'list') {
        var arr = [];
        payload?.newList?.map((i) => {
          var voci = (i?.vat / 100) * i?.deductible_co_insurance_amount;
          var voicr = (i?.vat / 100) * i?.deductible_credit_insurance_amount;
          var nicr = i?.deductible_credit_insurance_amount + voicr - i?.ins_credit_vat_exempt;
          arr.push({
            ...i,
            id: i?.id,
            english_description: i?.service_description_english,
            tax: i?.vat_amount,
            co_insurance: i?.deductible_co_insurance_amount,
            vat_on_co_insurance: voci,
            vat_exemption_co_insurance: i?.vat_exemption,
            insurance_credit_receivable: i?.deductible_credit_insurance_amount,
            vat_on_insurance_credit_receivable: voicr,
            vat_exemption_insurance_credit_receivable: i?.ins_credit_vat_exempt,
            net_insurance_credit_receivable: nicr,
          });
        });
        state.selectedInvsList = arr;
        state.salesFooterObj = payload?.newObj;
      } else if (payload.check === 'reset') {
        state.selectedInvsList = [];
        state.salesFooterObj = {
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
    ['salesInvoice/ViewTaxInvoice/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.taxInvObj = data?.data;
        state.saleInvIds = data?.data?.invoice_ids;
      }
    },
    ['salesInvoice/UpdateTaxInvoice/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['salesInvoice/ApproveTaxInvoice/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['salesInvoice/ViewApprovedTaxInvoice/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.taxInvObj = data?.data;
      }
    },
    ['salesInvoice/DeleteTaxInvoice/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['salesInvoice/SalesGlobalServices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.globalSalesServices = data?.data;
      }
    },
    ['salesInvoice/GetSalesBranchWarehouse/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.salesWarehousList = data?.data;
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
