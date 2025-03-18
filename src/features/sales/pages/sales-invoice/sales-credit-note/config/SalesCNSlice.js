import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import { invoiceInsuranceItemsCalc } from 'src/utils/billingCalculations';

const SalesCNSlice = createSlice({
  name: 'salesCreditNote',
  initialState: {
    buInsServices: [],
    selectedCNList: [],
    proformaInvoices: [],
    salesCNFooterObj: {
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
    saleCNStatus: false,
    isSaleCNLoading: false,
    saleInvIds: [],
    taxInvObj: null,
  },
  reducers: {
    handleInvActivityLogs: (state, { payload }) => {
      const arr = [...state.invActivityLogArr];
      if (payload.check === 'addUpdate') {
        const addOrReplace = (arr, newObj) => [...arr.filter((o) => o.id !== newObj.id), { ...newObj }];
        state.invActivityLogArr = addOrReplace(arr, payload);
      } else {
        state.invActivityLogArr = [];
      }
    },
    handleSaleCNStatus: (state, { payload }) => {
      state.saleCNStatus = payload;
    },
    setSaleCNLoading: (state, { payload }) => {
      state.isSaleCNLoading = payload;
    },
    handleSalesCNTableData: (state, { payload }) => {
      if (payload.check === 'add') {
        state.selectedCNList = [...state.selectedCNList, payload?.newobj];

        var arr = [...state?.selectedCNList];
        const sIndex = arr.findIndex((item) => !item?.service_order_id && item?.code === payload?.item?.code);
        //&& item?.type === 'Service'
        if (sIndex > -1) arr[sIndex].quantity++;
        else {
          arr.push({
            ...payload?.item,
            quantity: 1,
            actual_quantity: 1,
            type: 'Service',
            discount_type: '%',
          });
        }
        state.selectedCNList = arr;
      } else if (payload.check === 'desc') {
        state.selectedCNList[payload.index].english_description = payload.value || '';
      } else if (payload.check === 'price') {
        state.selectedCNList[payload.index].price = payload.value || '';
      } else if (payload.check === 'qty') {
        state.selectedCNList[payload.index].quantity = payload.value || '';
      } else if (payload.check === 'grossAmt') {
        state.selectedCNList[payload.index].gross_amount = payload.value || '';
      } else if (payload?.check === 'discType') {
        state.selectedCNList[payload.index].discount_type = payload.value || '';
      } else if (payload?.check === 'discPercent') {
        state.selectedCNList[payload.index].discount = payload.value || '';
      } else if (payload?.check === 'discAmt') {
        var arr = [...(state?.selectedCNList || [])];

        const discPercent =
          Number(payload.value) / (Number(arr[payload.index]?.price) * Number(arr[payload.index]?.quantity));

        arr[payload?.index].discount_amount = payload.value || 0;
        arr[payload?.index].discount = (discPercent * 100).toFixed(6) || 0;
      } else if (payload?.check === 'Insurance') {
        var c_id = payload?.c_id || '';
        var coInsMax = payload?.co_ins_max || 0;
        var coInsPatientShare = payload?.co_ins_patient_share || 0;
        var coInsWithVat = 0;
        var netInsReceivable = 0;
        const {
          newArr,
          totalGrossAmount,
          totalDiscountAmount,
          totalBeforeVat,
          totalVatAmount,
          totalVatExmpt,
          totalQty,

          totalPatientShare,
          totalPatientVat,
          totalInsuranceReceivable,
          totalInsuranceReceivableVat,
        } = invoiceInsuranceItemsCalc(arr, c_id, coInsPatientShare, coInsMax, payload?.type);
        // console.log({arr,
        //   totalGrossAmount,
        //   totalDiscountAmount,
        //   totalBeforeVat,
        //   totalVatAmount,
        //   totalVatExmpt,
        //   totalQty,

        //   totalPatientShare,
        //   totalPatientVat,
        //   totalInsuranceReceivable,
        //   totalInsuranceReceivableVat,
        // });

        coInsWithVat = totalPatientShare + totalPatientVat - totalVatExmpt;
        netInsReceivable = totalInsuranceReceivable + totalInsuranceReceivableVat;
        state.selectedInvServices = newArr;

        state.salesCNFooterObj = {
          ...state.salesCNFooterObj,
          gross_amount: totalGrossAmount,
          discount_amount: totalDiscountAmount,
          before_vat: totalBeforeVat,
          vat: totalVatAmount,
          // cash_invoice_information
          citizen_vat_exemption: totalVatExmpt,
          net_amount: coInsWithVat,
          quantity: totalQty,
          co_insurance: totalPatientShare,
          co_insurance_with_vat: coInsWithVat,
          vat_on_co_insurance: totalPatientVat,
          // credit invoice info
          insurance_credit_receivable: totalInsuranceReceivable,
          vat_on_insurance_credit_receivable: totalInsuranceReceivableVat,
          citizen_vat_exemption_insurance_credit_receivable: 0,
          net_insurance_credit_receivable: netInsReceivable,
        };
      } else if (payload.check === 'delete') {
        var newArr = state.selectedCNList?.filter((_, index) => index !== payload?.index);
        state.selectedCNList = newArr;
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
        state.selectedCNList = arr;
        state.salesCNFooterObj = payload?.newObj;
      } else if (payload.check === 'reset') {
        state.selectedCNList = [];
        state.salesCNFooterObj = {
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
    ['salesCreditNote/GetBUInsServices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.buInsServices = data;
      }
    },
    ['salesCreditNote/GetProformaInvoices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.proformaInvoices = data?.data;
      }
    },
    ['salesCreditNote/DraftTaxInvoice/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['salesCreditNote/ViewTaxInvoice/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.taxInvObj = data?.data;
        state.saleInvIds = data?.data?.invoice_ids;
      }
    },
    ['salesCreditNote/UpdateTaxInvoice/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['salesCreditNote/ApproveTaxInvoice/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['salesCreditNote/ViewApprovedTaxInvoice/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.taxInvObj = data?.data;
      }
    },
  },
});

export const { handleInvActivityLogs, setSaleCNLoading, handleSaleCNStatus, handleSalesCNTableData } =
  SalesCNSlice.actions;

export default SalesCNSlice.reducer;
