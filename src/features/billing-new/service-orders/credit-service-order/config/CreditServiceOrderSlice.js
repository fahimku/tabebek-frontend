import { createSlice } from '@reduxjs/toolkit';
import { serviceOrderCreditCalc } from '../credit-service-order-detail/utils';
import { toast } from 'react-toastify';
import { CreditSingleFooterCalc } from '../credit-service-order-detail/CreditSOMultiPractitioners';

const staffObjMulti = {
  staff_id: null,
  staff_type: null,
  specialty_id: null,
  sub_specialty_id: null,
  spList: [],
  srAndPkgList: [],
};

const CreditServiceOrderSlice = createSlice({
  name: 'CreditServiceOrder',
  initialState: {
    soCreditServices: [],
    soCreditPackages: [],
    singleCreditSOObj: null,
    creditSOFooterObj: null,
    creditDocsWithItems: [staffObjMulti],
    creditSOLogsArr: [],
    soCreditLoading: false,
    creditPkgDetails: {
      availed_sess: 0,
      availed_amt: 0,
      balance_amt: 0,
      amtnew: 0,
      pendingTotal: 0,
      recPaid: 0,
      invAvailedSess: 0,
    },
  },
  reducers: {
    setSOCreditLoading: (state, { payload }) => {
      state.soCreditLoading = payload;
    },
    EmptyCreditLogs: (state, { payload }) => {
      var obj = { ...state.singleCreditSOObj };
      obj.service_order_log = [];
      state.singleCreditSOObj = obj;
    },
    handleCreditSOSelectedItems: (state, { payload }) => {
      if (payload?.check === 'STAFF_ID') {
        state.creditDocsWithItems[payload?.index].staff_id = payload?.staff_id || null;
        state.creditDocsWithItems[payload?.index].staff_type = payload?.staff_type || null;
        state.creditDocsWithItems[payload?.index].spList = payload?.list || [];
        state.creditDocsWithItems[payload?.index].specialty_id = payload?.sp || null;
        state.creditDocsWithItems[payload?.index].sub_specialty_id = payload?.subSp || null;
      } else if (payload?.check === 'SPECIALITY_ID') {
        state.creditDocsWithItems[payload?.index].specialty_id = payload?.sp || null;
        state.creditDocsWithItems[payload?.index].sub_specialty_id = payload?.subSp || null;
      } else if (payload?.check === 'STAFF_TYPE') {
        state.creditDocsWithItems[payload?.index].staff_type = payload?.staff_type || null;
      } else if (payload?.check === 'ADD_ITEM') {
        state.creditDocsWithItems = [...state.creditDocsWithItems, staffObjMulti];
      } else if (payload?.check === 'DELETE_ITEM') {
        var arr = [...(state?.creditDocsWithItems || [])];
        var newArr = arr?.filter((_, index) => index !== payload?.index);

        state.creditDocsWithItems = newArr;
      } else if (payload?.check === 'REPLACE_ARR') {
        state.creditDocsWithItems = payload;
      } else if (payload?.check === 'addService') {
        var arr = [...state.creditDocsWithItems[payload?.index]?.srAndPkgList];
        const sIndex = arr.findIndex(
          (item) =>
            item?.code === payload?.item?.code && item?.bill_type === payload?.bill_type && item?.type === 'Service'
        );
        if (sIndex > -1) {
          arr[sIndex].quantity = arr[sIndex].quantity + 1;
        } else {
          arr.push({
            ...payload?.item,
            quantity: 1,
            actual_quantity: 1,
            appt_qty: 0,
            type: 'Service',
            vat_exemption: 0,
            before_vat: 0,
            bill_type: payload?.bill_type,
            discount_type: payload?.item?.discount_type || '%',
          });
        }
        state.creditDocsWithItems[payload?.index].srAndPkgList = arr;
      } else if (payload?.check === 'addPackage') {
        var arr = [...state.creditDocsWithItems[payload?.index]?.srAndPkgList];
        const pIndex = arr.findIndex(
          (item) =>
            item?.code === payload?.item?.code && item?.bill_type === payload?.bill_type && item?.type === 'Package'
        );
        if (pIndex > -1) {
          arr[pIndex].quantity++;
        } else {
          var serviceArr = [];
          payload?.packageServices?.map((si) => {
            serviceArr.push({
              ...si,
              actual_quantity: si?.quantity,
              appt_qty: 0,
              discount_type: si?.discount_type || '%',
              max_discount: si?.discount,
              max_discount_amount: si?.discount_amount,
            });
          });
          arr.push({
            ...payload?.item,
            quantity: 1,
            type: 'Package',
            services: serviceArr,
            bill_type: payload?.bill_type,
          });
        }
        state.creditDocsWithItems[payload?.index].srAndPkgList = arr;
      } else if (payload?.check === 'MAIN_QTY') {
        var arr = [...state.creditDocsWithItems[payload?.index]?.srAndPkgList];
        arr[payload?.itemIndex].quantity = Number(payload?.value);

        state.creditDocsWithItems[payload?.index].srAndPkgList = arr;
      } else if (payload?.check === 'MAIN_DISC_TYPE') {
        var arr = [...state.creditDocsWithItems[payload?.index]?.srAndPkgList];
        arr[payload?.itemIndex].discount_type = payload?.value;

        state.creditDocsWithItems[payload?.index].srAndPkgList = arr;
      } else if (payload?.check === 'MAIN_DISC') {
        var arr = [...state.creditDocsWithItems[payload?.index]?.srAndPkgList];
        arr[payload?.itemIndex].discount = payload?.value;

        state.creditDocsWithItems[payload?.index].srAndPkgList = arr;
      } else if (payload?.check === 'MAIN_DISC_AMOUNT') {
        var arr = [...state.creditDocsWithItems[payload?.index]?.srAndPkgList];
        arr[payload?.itemIndex].discount_amount = payload?.value;
        const discPercent =
          Number(payload.value) / (Number(arr[payload.itemIndex]?.price) * Number(arr[payload.itemIndex]?.quantity));
        arr[payload.itemIndex].discount = (discPercent * 100).toFixed(2);

        state.creditDocsWithItems[payload?.index].srAndPkgList = arr;
      } else if (payload?.check === 'INNER_DISC_TYPE') {
        var arr = [...state.creditDocsWithItems[payload?.index]?.srAndPkgList[payload?.pkgIndex]?.services];
        arr[payload?.itemIndex].discount_type = payload?.value;

        state.creditDocsWithItems[payload?.index].srAndPkgList[payload?.pkgIndex].services = arr;
      } else if (payload?.check === 'INNER_DISC') {
        var arr = [...state.creditDocsWithItems[payload?.index]?.srAndPkgList[payload?.pkgIndex]?.services];
        arr[payload?.itemIndex].discount = payload?.value;

        state.creditDocsWithItems[payload?.index].srAndPkgList[payload?.pkgIndex].services = arr;
      } else if (payload?.check === 'INNER_DISC_AMOUNT') {
        var arr = [...state.creditDocsWithItems[payload.index].srAndPkgList[payload?.pkgIndex].services];
        arr[payload.itemIndex].discount_amount = payload.value;

        const discPercent =
          Number(payload.value || 0) /
          (Number(arr[payload.itemIndex]?.price || 0) * Number(arr[payload.itemIndex]?.quantity || 0));
        arr[payload.itemIndex].discount = (discPercent * 100).toFixed(2);

        state.creditDocsWithItems[payload.index].srAndPkgList[payload?.pkgIndex].services = arr;
      } else if (payload?.check === 'CREDIT_CALC') {
        const arr = [...state.creditDocsWithItems];
        var coInsMax = payload?.coInsMax || 0;
        var coInsPatientShare = payload?.coInsPatientShare;
        // console.log({ arr, coInsMax, coInsPatientShare });

        var combinObj = {
          gross_amount: 0,
          discount_amount: 0,
          net_before_vat: 0,
          tax: 0,
          // cash_invoice_information
          citizen_vat_exemption: 0,
          net_amount: 0,
          quantity: 0,
          receipt_amount: 0,
          co_insurance_with_vat: 0,
          co_insurance: 0,
          vat_on_co_insurance: 0,
          // credit invoice info
          credit_receivable: 0,
          vat_on_credit_receivable: 0,
          vat_exemption_credit_receivable: 0,
          net_credit_receivable: 0,
        };

        arr?.map((secItem, index) => {
          const {
            newArr,
            totalGrossAmount,
            totalDiscountAmount,
            totalBeforeVat,
            totalVatAmount,
            totalVatExmpt,
            totalQty,
            totalCreditReceivable,
            totalCreditReceivableVat,
            totalCreditVatExmpt,
            totalPatientShare,
            totalPatientVat,
          } = serviceOrderCreditCalc(secItem?.srAndPkgList, coInsPatientShare, coInsMax, payload?.type);

          var coInsWithVat = totalPatientShare + totalPatientVat - totalVatExmpt;
          var netCreditReceivable = totalCreditReceivable + totalCreditReceivableVat - totalCreditVatExmpt;

          combinObj = {
            gross_amount: combinObj?.gross_amount + totalGrossAmount,
            discount_amount: combinObj?.discount_amount + totalDiscountAmount,
            net_before_vat: combinObj?.net_before_vat + totalBeforeVat,
            tax: combinObj?.tax + totalVatAmount,
            // cash_invoice_information
            citizen_vat_exemption: payload?.type !== 'ID' ? 0 : combinObj?.citizen_vat_exemption + totalVatExmpt,
            net_amount: combinObj?.net_amount + coInsWithVat,
            quantity: combinObj?.quantity + totalQty,
            receipt_amount: 0,
            co_insurance_with_vat: combinObj?.co_insurance_with_vat + coInsWithVat,
            co_insurance: combinObj?.co_insurance + totalPatientShare,
            vat_on_co_insurance: combinObj?.vat_on_co_insurance + totalPatientVat,
            // credit invoice info
            credit_receivable: combinObj?.credit_receivable + totalCreditReceivable,
            vat_on_credit_receivable: combinObj?.vat_on_credit_receivable + totalCreditReceivableVat,
            vat_exemption_credit_receivable: combinObj?.vat_exemption_credit_receivable + totalCreditReceivableVat,
            net_credit_receivable: combinObj?.net_credit_receivable + netCreditReceivable,
          };
          arr[index].srAndPkgList = newArr;
        });
        state.creditSOFooterObj = combinObj;
        state.creditDocsWithItems = arr;
      } else if (payload?.check === 'DELETE') {
        var arr = [...state.creditDocsWithItems[payload?.index]?.srAndPkgList];
        var newArr = arr?.filter((_, index) => index !== payload?.itemIndex);

        state.creditDocsWithItems[payload?.index].srAndPkgList = newArr;
      } else if (payload?.check === 'EMPTY_INDEXED_ARR') {
        state.creditDocsWithItems[payload?.index].srAndPkgList = [];
      } else if (payload?.check === 'EMPTY') {
        state.creditDocsWithItems = [staffObjMulti];
        state.creditSOFooterObj = null;
      } else if (payload?.check === 'LIST') {
        state.creditDocsWithItems = payload?.newList;
        state.creditSOFooterObj = payload?.fValue;
      } else {
        console.log('something went wrong.');
      }
    },
    handleCreditSOReset: (state, _) => {
      state.singleCreditSOObj = null;
      state.creditSOFooterObj = null;
      state.creditDocsWithItems = [staffObjMulti];
      state.creditSOLogsArr = [];
    },
  },

  extraReducers: {
    ['CreditServiceOrder/GetCreditSingleServiceOrder/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleCreditSOObj = data?.data;
      }
    },
    ['CreditServiceOrder/GetSOCreditServices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.soCreditServices = data;
      }
    },
    ['CreditServiceOrder/CreateCreditServiceOrder/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['CreditServiceOrder/CreditUpdateServiceOrder/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['CreditServiceOrder/BranchCreditPackages/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.soCreditPackages = data;
      }
    },
    ['CreditServiceOrder/GetApprovedServiceOrderView/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleCreditSOObj = data?.data;

        const {
          availed_sess,
          availed_amt,
          balance_amt,
          amtnew,
          pendingTotal,
          recPaid,
          isDiscInv,
          balance_sess,
          creditNoteQty,
        } = CreditSingleFooterCalc(data?.data);

        state.creditPkgDetails = {
          availed_sess,
          availed_amt,
          balance_amt,
          amtnew,
          pendingTotal,
          recPaid,
          isDiscInv,
          balance_sess,
          creditNoteQty,
        };
      }
    },
  },
});

export const { setSOCreditLoading, EmptyCreditLogs, handleCreditSOSelectedItems, handleCreditSOReset } =
  CreditServiceOrderSlice.actions;

export default CreditServiceOrderSlice.reducer;
