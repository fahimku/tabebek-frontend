import { createSlice } from '@reduxjs/toolkit';
import { invoiceCreditServicesCalc } from '../credit-service-order-detail/utils';
import { toast } from 'react-toastify';
import { getFixedAmount } from 'src/constants/helper';
import { addOrReplace } from 'src/utils/removeDuplicateValue';
import { CreditSingleFooterCalc } from '../credit-service-order-detail/CreditSOMultiPractitioners';

const staffObj = {
  staff_id: null,
  staff_type: null,
  specialty_id: null,
  sub_specialty_id: null,
  spList: [],
};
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
    creditSelectedItems: [],
    soCreditServices: [],
    soCreditPackages: [],
    singleCreditSOObj: null,
    multiPractitionerSrAndPkgList: [],
    creditSOFooterObj: null,
    practitionerList: [staffObj],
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
        var arr = [...state.multiPractitionerSrAndPkgList];
        // var arr = [...state.creditDocsWithItems[payload.docIndex].srAndPkgList];
        const sIndex = arr.findIndex(
          (item) => item?.code === payload?.item?.code && item?.type === 'Service' && payload?.docId === item?.staff_id
        );

        if (sIndex > -1) {
          arr[sIndex].quantity++;
        } else {
          arr.push({
            ...payload?.item,
            quantity: 1,
            staff_id: payload.docId,
            actual_quantity: 1,
            appt_qty: 0,
            discount_type: '%',
            bill_type: 'Credit',
            type: 'Service',
          });
        }
        // state.creditDocsWithItems[payload.docIndex].srAndPkgList = arr;
        state.multiPractitionerSrAndPkgList = arr;
      } else if (payload?.check === 'addPackage') {
        // var arr = [...state.creditDocsWithItems[payload.docIndex].srAndPkgList];
        var arr = [...state.multiPractitionerSrAndPkgList];
        const pIndex = arr.findIndex((item) => item?.code === payload?.item?.code && item?.type === 'Package');
        if (pIndex > -1) {
          arr[pIndex].quantity++;
        } else {
          var serviceArr = [];
          payload?.packageServices?.map((si) => {
            serviceArr.push({ ...si, actual_quantity: si?.quantity, appt_qty: 0, discount_type: '%' });
          });
          arr.push({
            ...payload?.item,
            quantity: 1,
            staff_id: payload.docId,
            type: 'Package',
            services: serviceArr,
            bill_type: 'Credit',
          });
        }
        state.multiPractitionerSrAndPkgList = arr;
      } else if (payload?.check === 'qty') {
        var arr = [...state.multiPractitionerSrAndPkgList];
        let index = arr.findIndex((v) => v.staff_id === payload?.docId && v.id === payload?.itemId);

        var qtyValue = payload?.value > 0 ? Number(payload?.value) : 1;

        arr[index].quantity = qtyValue;
        state.multiPractitionerSrAndPkgList = arr;
      } else if (payload?.check === 'appQty') {
        var arr = [...state.multiPractitionerSrAndPkgList];
        var mainQty = arr[payload?.index].quantity;
        var qtyValue = parseFloat(payload?.value);
        if (qtyValue > 0 && qtyValue <= mainQty) {
          arr[payload?.index].appt_qty = qtyValue;
        } else {
          arr[payload?.index].appt_qty = mainQty;
        }

        state.multiPractitionerSrAndPkgList = arr;
      } else if (payload?.check === 'discPercent') {
        var arr = [...state.multiPractitionerSrAndPkgList];
        let index = -1;
        arr?.filter((v, i) => {
          if (v.staff_id === payload?.docId && v.id === payload?.itemId) {
            index = i;
          }
        });

        arr[index].discount = payload?.value;
        state.multiPractitionerSrAndPkgList = arr;
      } else if (payload?.check === 'discAmt') {
        var arr = [...state.multiPractitionerSrAndPkgList];
        let index = -1;
        arr?.filter((v, i) => {
          if (v.staff_id === payload?.docId && v.id === payload?.itemId) {
            index = i;
          }
        });
        arr[index].discount_amount = payload?.value;

        const discPercent = Number(payload.value) / (Number(arr[index]?.price) * Number(arr[index]?.quantity));
        arr[index].discount = (discPercent * 100).toFixed(6);

        arr[index].discount = payload?.value;
        state.multiPractitionerSrAndPkgList = arr;
      } else if (payload?.check === 'discInnerPercent') {
        let arr = [...state.multiPractitionerSrAndPkgList];
        let index = arr.findIndex((v) => v.staff_id === payload.docId && v.id === payload.itemId);

        arr[index].services[payload.index].discount = payload.newValue;
        state.multiPractitionerSrAndPkgList = arr;
      } else if (payload?.check === 'discInnerAmt') {
        let arr = [...state.multiPractitionerSrAndPkgList];
        let index = arr.findIndex((v) => v.staff_id === payload.docId && v.id === payload.itemId);
        arr[index].services[payload.index].discount_amount = payload.newValue;

        const discPercent =
          Number(payload.value || 0) /
          (Number(arr[index].services[payload.index]?.price || 0) *
            Number(arr[index].services[payload.index]?.quantity || 0));
        arr[index].services[payload.index].discount = (discPercent * 100).toFixed(6);

        state.multiPractitionerSrAndPkgList = arr;
      } else if (payload?.check === 'innerQty') {
        let arr = [...state.multiPractitionerSrAndPkgList];
        let index = arr.findIndex((v) => v.staff_id === payload.docId && v.id === payload.itemId);
        arr[index].services[payload.index].quantity = payload.newValue;

        var mainQty = arr[index].services[payload.index].quantity;
        var qtyValue = parseFloat(payload?.value);
        if (qtyValue > 0 && qtyValue <= mainQty) {
          arr[index].services[payload.index].appt_qty = qtyValue;
        } else {
          arr[index].services[payload.index].appt_qty = mainQty;
        }
        state.multiPractitionerSrAndPkgList = arr;
      } else if (payload?.check === 'calc') {
        const arr = [...state.multiPractitionerSrAndPkgList];
        var c_id = payload?.c_id || '';
        var coInsMax = payload?.coInsMax || 0;
        var coInsPatientShare = payload?.coInsPatientShare;
        // console.log({ arr, c_id, coInsMax, coInsPatientShare });

        var coInsWithVat = 0;
        var netAmount = 0;
        var net_credit_receivable = 0;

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
          totalPatientShare,
          totalPatientVat,
        } = invoiceCreditServicesCalc(arr, c_id, coInsPatientShare, coInsMax);

        coInsWithVat = totalPatientShare + totalPatientVat;
        netAmount = Number(coInsWithVat) - Number(totalVatExmpt);
        net_credit_receivable = totalCreditReceivable + totalCreditReceivableVat;

        state.creditSOFooterObj = {
          ...state.creditSOFooterObj,
          gross_amount: parseFloat(totalGrossAmount),
          discount_amount: parseFloat(totalDiscountAmount),
          net_before_vat: parseFloat(totalBeforeVat),
          tax: parseFloat(totalVatAmount),
          // cash_invoice_information
          citizen_vat_exemption: parseFloat(totalVatExmpt),
          net_amount: parseFloat(netAmount),
          quantity: totalQty,
          receipt_amount: parseFloat(netAmount),
          co_insurance_with_vat: parseFloat(coInsWithVat),
          co_insurance: parseFloat(totalPatientShare),
          vat_on_co_insurance: parseFloat(totalPatientVat),
          // credit invoice info
          credit_receivable: getFixedAmount(totalCreditReceivable),
          vat_on_credit_receivable: getFixedAmount(totalCreditReceivableVat),
          vat_exemption_credit_receivable: getFixedAmount(totalCreditReceivableVat),
          net_credit_receivable: getFixedAmount(net_credit_receivable),
        };

        state.multiPractitionerSrAndPkgList = newArr;
      } else if (payload?.check === 'remove') {
        var arr = [...state.multiPractitionerSrAndPkgList];

        let index = arr.findIndex((v) => v.staff_id === payload?.docId && v.id === payload?.itemId);

        if (index !== -1) {
          arr.splice(index, 1);
        }

        state.multiPractitionerSrAndPkgList = arr;
      } else if (payload?.check === 'EMPTY_INDEXED_ARR') {
        state.creditDocsWithItems[payload?.index].srAndPkgList = [];
      } else if (payload?.check === 'empty') {
        state.footerTotalObj = null;
        state.multiPractitionerSrAndPkgList = [];
      } else if (payload?.check === 'list') {
        state.multiPractitionerSrAndPkgList = payload?.newList;
      } else {
        console.log('something went wrong.');
      }
    },
    handleCreditSOReset: (state, _) => {
      state.singleCreditSOObj = null;
      state.creditSOFooterObj = null;
      state.creditSelectedItems = [];
      state.practitionerList = [staffObj];
      state.creditDocsWithItems = [staffObjMulti];
      state.footerTotalObj = null;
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
        state.creditSelectedItems = data?.data?.bill_services;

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

export const { handleCreditSOSelectedItems, setSOCreditLoading, handleCreditSOReset } = CreditServiceOrderSlice.actions;

export default CreditServiceOrderSlice.reducer;
