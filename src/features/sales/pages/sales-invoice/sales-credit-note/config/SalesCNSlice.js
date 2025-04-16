import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import { salesCNItemsCalc } from '../add-update-sales-credit-note/utills';
import { toFixedNumber } from 'src/utils/formatNumber';

const SalesCNSlice = createSlice({
  name: 'salesCreditNote',
  initialState: {
    buInsServices: [],
    buTaxArr: [],
    selectedCNList: [],
    salesCNFooterObj: {
      quantity: 0,
      gross_amount: 0,
      discount_amount: 0,
      before_vat: 0,
      vat_amount: 0,
      insurance_credit_receivable: 0,
      vat_on_insurance_credit_receivable: 0,
      vat_exemption_insurance_credit_receivable: 0,
      net_insurance_credit_receivable: 0,
    },
    saleCNStatus: false,
    isSaleCNLoading: false,
    salesCNObj: null,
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
    handleListWithTax: (state, { payload }) => {
      var arr = [];
      payload?.itemList?.forEach((item) => {
        var taxObj = payload?.taxList?.find((i) => i?.precentage == item?.vat);
        arr.push({
          ...item,
          vat: taxObj,
        });
      });
      state.selectedCNList = arr;
    },
    handleSalesCNTableData: (state, { payload }) => {
      if (payload.check === 'add') {
        var arr = [...state?.selectedCNList];
        const sIndex = arr.findIndex((item) => !item?.service_order_id && item?.code === payload?.newobj?.code);
        //&& item?.type === 'Service'
        if (sIndex > -1) arr[sIndex].quantity++;
        else {
          var taxObj = state.buTaxArr?.find((i) => i?.id == payload?.newobj?.tax_information?.id);
          arr.push({
            ...payload?.newobj,
            quantity: 1,
            type: 'Service',
            vat: taxObj || null,
          });
        }
        state.selectedCNList = arr;
      } else if (payload.check === 'code') {
        state.selectedCNList[payload.index].code = payload.value || '';
      } else if (payload.check === 'desc') {
        state.selectedCNList[payload.index].english_description = payload.value || '';
      } else if (payload.check === 'price') {
        state.selectedCNList[payload.index].price = payload.value || '';
      } else if (payload.check === 'qty') {
        state.selectedCNList[payload.index].quantity = payload.value || '';
      } else if (payload?.check === 'discType') {
        state.selectedCNList[payload.index].discount_type = payload.value || '';
      } else if (payload?.check === 'discPercent') {
        state.selectedCNList[payload.index].discount = payload.value || '';
      } else if (payload?.check === 'discAmt') {
        var arr = [...(state?.selectedCNList || [])];

        const discPercent =
          Number(payload.value) / (Number(arr[payload.index]?.price) * Number(arr[payload.index]?.quantity));

        arr[payload?.index].discount_amount = payload.value || 0;
        arr[payload?.index].discount = toFixedNumber(discPercent * 100) || 0;
      } else if (payload?.check === 'vat') {
        state.selectedCNList[payload.index].vat = payload.value || '';
      } else if (payload?.check === 'calc') {
        var arr = [...(state?.selectedCNList || [])];
        if (payload?.billType === 'Insurance') {
          const { newArr, footerObj } = salesCNItemsCalc(arr);
          // console.log({ newArr, footerObj });

          state.salesCNFooterObj = {
            ...state.salesCNFooterObj,
            quantity: footerObj?.quantity,
            gross_amount: footerObj?.gross_amount,
            discount_amount: footerObj?.discount_amount,
            before_vat: footerObj?.before_vat,
            vat_amount: footerObj?.vat_amount,
            insurance_credit_receivable: footerObj?.ins_receiveable,
            vat_on_insurance_credit_receivable: footerObj?.ins_vat_amount,
            vat_exemption_insurance_credit_receivable: footerObj?.insurance_vat_exempt,
            net_insurance_credit_receivable: footerObj?.net_ins_receiveable,
          };
          state.selectedCNList = newArr;
        }
      } else if (payload.check === 'delete') {
        var newArr = state.selectedCNList?.filter((_, index) => index !== payload?.index);
        state.selectedCNList = newArr;
      } else if (payload.check === 'list') {
        state.selectedCNList = payload?.newList;
        state.salesCNFooterObj = payload?.newObj;
      } else if (payload.check === 'reset') {
        state.selectedCNList = [];
        state.salesCNFooterObj = {
          quantity: 0,
          gross_amount: 0,
          discount_amount: 0,
          before_vat: 0,
          vat_amount: 0,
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
    ['salesCreditNote/GetBUTax/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.buTaxArr = data?.data;
      }
    },
    ['salesCreditNote/DraftTaxCredit/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['salesCreditNote/ViewTaxCreditNote/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.salesCNObj = data?.data;
      }
    },
    ['salesCreditNote/UpdateTaxCreditNote/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['salesCreditNote/ApproveTaxCreditNote/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['salesCreditNote/ViewApprovedTaxCreditNote/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        var obj = data?.data;
        state.salesCNObj = obj;
        state.selectedCNList = obj?.services;
        state.salesCNFooterObj = {
          quantity: 0,
          gross_amount: obj?.gross_amount,
          discount_amount: obj?.discount_amount,
          before_vat: obj?.net_before_vat,
          vat_amount: obj?.tax,
          insurance_credit_receivable: obj?.performa_invoice_information?.insurance_receivable,
          vat_on_insurance_credit_receivable: obj?.performa_invoice_information?.vat_on_insurance_receivable,
          vat_exemption_insurance_credit_receivable:
            obj?.performa_invoice_information?.vat_exemption_insurance_receivable,
          net_insurance_credit_receivable: obj?.performa_invoice_information?.net_insurance_receivable,
        };
      }
    },
  },
});

export const {
  handleInvActivityLogs,
  setSaleCNLoading,
  handleSaleCNStatus,
  handleListWithTax,
  handleSalesCNTableData,
} = SalesCNSlice.actions;

export default SalesCNSlice.reducer;
