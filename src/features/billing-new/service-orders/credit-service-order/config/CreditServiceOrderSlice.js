import { createSlice } from '@reduxjs/toolkit';
import { invoiceCreditServicesCalc } from '../credit-service-order-detail/utils';
import { toast } from 'react-toastify';
import { getFixedAmount } from 'src/constants/helper';
import { cashApproveItemsCalc, cashItemsCalculation } from 'src/utils/billingCalculations';
import { map } from 'jquery';
import { addOrReplace } from 'src/utils/removeDuplicateValue';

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
};

const CreditServiceOrderSlice = createSlice({
  name: 'CreditServiceOrder',
  initialState: {
    creditSelectedItems: [],
    soCreditServices: [],
    singleServiceOrderObj: null,
    multiPractitionerSrAndPkgList: [],
    creditSOFooterObj: null,
    practitionerList: [staffObj],
    multiPractitionerList: [staffObjMulti],
    creditSOLogsArr: [],
  },
  reducers: {
    handleCreditMultiPractitioners: (state, { payload }) => {
      if (payload?.check === 'STAFF_ID') {
        state.multiPractitionerList[payload?.index].staff_id = payload?.staff_id || null;
        state.multiPractitionerList[payload?.index].staff_type = payload?.staff_type || null;
        state.multiPractitionerList[payload?.index].spList = payload?.list || [];
        state.multiPractitionerList[payload?.index].specialty_id = payload?.sp || null;
        state.multiPractitionerList[payload?.index].sub_specialty_id = payload?.subSp || null;
      } else if (payload?.check === 'SPECIALITY_ID') {
        state.multiPractitionerList[payload?.index].specialty_id = payload?.sp || null;
        state.multiPractitionerList[payload?.index].sub_specialty_id = payload?.subSp || null;
      } else if (payload?.check === 'ADD_ITEM') {
        state.multiPractitionerList = [...state.multiPractitionerList, staffObjMulti];
      } else if (payload?.check === 'DELETE_ITEM') {
        state.multiPractitionerList = state.multiPractitionerList?.filter((_, i) => i !== payload?.index);
      } else if (payload?.check === 'REPLACE_ARR') {
        state.multiPractitionerList = payload;
      }
    },
    handleCreditMultiDocServices: (state, { payload }) => {
      let serAndPacArr = state.multiPractitionerList[payload?.index]?.srAndPkgList;
      if (payload?.check === 'ADD') {
        if (payload?.index > -1) {
          state.multiPractitionerList[payload?.index]?.srAndPkgList.push(payload.newValue);
        }
      } else if (payload?.check === 'SPECIALITY_ID') {
        state.multiPractitionerList[payload?.index].specialty_id = payload?.sp || null;
        state.multiPractitionerList[payload?.index].sub_specialty_id = payload?.subSp || null;
      } else if (payload?.check === 'ADD_ITEM') {
        state.multiPractitionerList = [...state.multiPractitionerList, staffObjMulti];
      } else if (payload?.check === 'REMOVE') {
        const practitionerIndex = payload?.index; // Index for the multiPractitionerList
        const itemIndexToRemove = payload?.itemIndex; // Index for the srAndPkgList

        if (practitionerIndex != null && itemIndexToRemove != null) {
          const newArr = state.multiPractitionerList[practitionerIndex]?.srAndPkgList?.filter(
            (_, i) => i !== itemIndexToRemove
          );
          state.multiPractitionerList[practitionerIndex].srAndPkgList = newArr;
        }
      } else if (payload?.check === 'REPLACE_ARR') {
        state.multiPractitionerList = payload;
      }
    },

    handleSOCreditMultiDocSelectedItems: (state, { payload }) => {
      if (payload?.check === 'addService') {
        var arr = [...state.multiPractitionerSrAndPkgList];
        // var arr = [...state.multiPractitionerList[payload.docIndex].srAndPkgList];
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
            type: 'Service',
          });
        }
        // state.multiPractitionerList[payload.docIndex].srAndPkgList = arr;
        state.multiPractitionerSrAndPkgList = arr;
      } else if (payload?.check === 'addPackage') {
        // var arr = [...state.multiPractitionerList[payload.docIndex].srAndPkgList];
        var arr = [...state.multiPractitionerSrAndPkgList];
        const pIndex = arr.findIndex((item) => item?.code === payload?.item?.code && item?.type === 'Package');
        if (pIndex > -1) {
          arr[pIndex].quantity++;
        } else {
          var serviceArr = [];
          payload?.packageServices?.map((si) => {
            serviceArr.push({ ...si, actual_quantity: si?.quantity, appt_qty: 0 });
          });
          arr.push({
            ...payload?.item,
            quantity: 1,
            staff_id: payload.docId,
            type: 'Package',
            services: serviceArr,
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

        console.log('serviceArr israil gular', arr[index], payload);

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
        var isDamt = payload?.isDamt;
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
        } = invoiceCreditServicesCalc(arr, c_id, coInsPatientShare, coInsMax, isDamt);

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
      }
      // else if (payload?.check === 'calc') {
      //   const { newArr, footerObj } = cashApproveItemsCalc(
      //     state.multiPractitionerList[payload.docIndex].srAndPkgList,
      //     payload?.c_id,
      //     payload?.isDamt || false
      //   );
      //   state.footerTotalObj = footerObj;
      //   console.log('newArr', newArr, payload);
      //   state.multiPractitionerList[payload.docIndex].srAndPkgList = newArr;
      // }
      else if (payload?.check === 'aproveCalc') {
        const { newArr, footerObj } = cashApproveItemsCalc(
          state.multiPractitionerList[payload.docIndex].srAndPkgList,
          payload?.c_id
        );
        state.footerTotalObj = footerObj;
        state.multiPractitionerList[payload.docIndex].srAndPkgList = newArr;
      }
      if (payload?.check === 'remove') {
        var arr = [...state.multiPractitionerSrAndPkgList];

        let index = arr.findIndex((v) => v.staff_id === payload?.docId && v.id === payload?.itemId);

        if (index !== -1) {
          arr.splice(index, 1);
        }

        state.multiPractitionerSrAndPkgList = arr;
      } else if (payload?.check === 'removeDoc') {
        state.multiPractitionerList = state.multiPractitionerList?.filter((_, i) => i !== payload?.index);
        state.multiPractitionerSrAndPkgList = state.multiPractitionerSrAndPkgList.filter(
          (item) => item.staff_id !== payload.docId
        );
      } else if (payload?.check === 'empty') {
        state.footerTotalObj = null;
        state.multiPractitionerSrAndPkgList = [];
      } else if (payload?.check === 'list') {
        state.multiPractitionerSrAndPkgList = payload?.newList;
      } else {
        console.log('something went wrong.');
      }
    },

    handleSOCreditSelectedItems: (state, { payload }) => {
      const logArr = [...state.creditSOLogsArr];
      if (payload?.check === 'addService') {
        var arr = [...state?.creditSelectedItems];
        const sIndex = arr.findIndex((item) => item?.code === payload?.item?.code && item?.type === 'Service');
        if (sIndex > -1) {
          var newValue = arr[sIndex].quantity + 1;

          // arr[sIndex].quantity++;
          state.creditSOLogsArr = addOrReplace(logArr, {
            check: 'addUpdate',
            id: `item_${sIndex}`,
            newLog: `Changed service SER-${payload?.item?.code} value of quantity from ${state.singleServiceOrderObj?.bill_services[sIndex]?.quantity} to ${newValue}`,
          });
        } else {
          arr.push({
            ...payload?.item,
            quantity: 1,
            actual_quantity: 1,
            appt_qty: 0,
            type: 'Service',
          });
          state.creditSOLogsArr = addOrReplace(logArr, {
            check: 'addUpdate',
            id: `item_${sIndex}`,
            newLog: `New Service SER-${payload?.item?.code} added`,
          });
        }
        state.creditSelectedItems = arr;
      } else if (payload?.check === 'addPackage') {
        var arr = [...state?.creditSelectedItems];
        const pIndex = arr.findIndex((item) => item?.code === payload?.item?.code && item?.type === 'Package');
        if (pIndex > -1) {
          // arr[pIndex].quantity++;
          var newValue = arr[pIndex].quantity + 1;
          state.creditSOLogsArr = addOrReplace(logArr, {
            check: 'addUpdate',
            id: `item_${pIndex}`,
            newLog: `Changed Package PKG-${payload?.item?.code} value of quantity from ${state.singleServiceOrderObj?.bill_services[pIndex]?.quantity} to ${newValue}`,
          });
        } else {
          var serviceArr = [];
          payload?.packageServices?.map((si) => {
            serviceArr.push({ ...si, actual_quantity: si?.quantity, appt_qty: 0, staff_id: payload.docId });
          });
          arr.push({
            ...payload?.item,
            quantity: 1,
            type: 'Package',
            services: serviceArr,
            staff_id: payload.docId,
          });
          state.creditSOLogsArr = addOrReplace(logArr, {
            check: 'addUpdate',
            id: `item_${pIndex}`,
            newLog: `New Package PKG-${payload?.item?.code} added`,
          });
        }
        state.creditSelectedItems = arr;
      } else if (payload?.check === 'qty') {
        var arr = [...state?.creditSelectedItems];
        var qtyValue = payload?.value > 0 ? Number(payload?.value) : 1;

        arr[payload?.index].quantity = qtyValue;
        state.creditSelectedItems = arr;
      } else if (payload?.check === 'appQty') {
        var arr = [...state?.creditSelectedItems];
        var mainQty = arr[payload?.index].quantity;
        var qtyValue = parseFloat(payload?.value);
        if (qtyValue > 0 && qtyValue <= mainQty) {
          arr[payload?.index].appt_qty = qtyValue;
        } else {
          arr[payload?.index].appt_qty = mainQty;
        }

        state.creditSelectedItems = arr;
      } else if (payload?.check === 'discPercent') {
        var arr = [...state?.creditSelectedItems];
        arr[payload?.index].discount = payload?.value;
        state.creditSelectedItems = arr;
      } else if (payload?.check === 'discAmt') {
        var arr = [...state?.creditSelectedItems];
        arr[payload?.index].discount_amount = payload?.value;

        const discPercent =
          Number(payload.value) / (Number(arr[payload.index]?.price) * Number(arr[payload.index]?.quantity));
        arr[payload.index].discount = (discPercent * 100).toFixed(6);

        state.creditSelectedItems = arr;
      } else if (payload?.check === 'discInnerPercent') {
        console.log('payload', payload);
        var serviceArr = [...state?.creditSelectedItems[payload?.pkgIndex].services];

        serviceArr[payload.index].discount = payload.value;

        state.creditSelectedItems[payload?.pkgIndex].services = serviceArr;
      } else if (payload?.check === 'discInnerAmt') {
        var serviceArr = [...state?.creditSelectedItems[payload?.pkgIndex].services];
        serviceArr[payload.index].discount_amount = payload.value;

        const discPercent =
          Number(payload.value || 0) /
          (Number(serviceArr[payload.index]?.price || 0) * Number(serviceArr[payload.index]?.quantity || 0));
        serviceArr[payload.index].discount = (discPercent * 100).toFixed(6);

        state.creditSelectedItems[payload?.pkgIndex].services = serviceArr;
      } else if (payload?.check === 'innerQty') {
        var serviceArr = [...state?.creditSelectedItems[payload?.pkgIndex].services];

        var mainQty = serviceArr[payload?.index].quantity;
        var qtyValue = parseFloat(payload?.value);
        if (qtyValue > 0 && qtyValue <= mainQty) {
          serviceArr[payload?.index].appt_qty = qtyValue;
        } else {
          serviceArr[payload?.index].appt_qty = mainQty;
        }
        state.creditSelectedItems[payload?.pkgIndex].services = serviceArr;
      } else if (payload?.check === 'calc') {
        const { newArr, footerObj } = cashItemsCalculation(
          state?.creditSelectedItems,
          payload?.c_id,
          payload?.isDamt || false
        );
        state.footerTotalObj = footerObj;
        state.creditSelectedItems = newArr;
      } else if (payload?.check === 'aproveCalc') {
        const { newArr, footerObj } = cashApproveItemsCalc(state?.creditSelectedItems, payload?.c_id);
        state.footerTotalObj = footerObj;
        state.creditSelectedItems = newArr;
      } else if (payload?.check === 'remove') {
        var arr = [...state?.creditSelectedItems];
        var newArr = arr?.filter((_, index) => index !== payload?.index);

        state.creditSelectedItems = newArr;
      } else if (payload?.check === 'empty') {
        state.footerTotalObj = null;
        state.creditSelectedItems = [];
      } else if (payload?.check === 'list') {
        state.creditSelectedItems = payload?.newList;
      } else {
        console.log('something went wrong.');
      }
    },
    handleCreditPractitioners: (state, { payload }) => {
      if (payload?.check === 'STAFF_ID') {
        state.practitionerList[payload?.index].staff_id = payload?.staff_id || null;
        state.practitionerList[payload?.index].staff_type = payload?.staff_type || null;
        state.practitionerList[payload?.index].spList = payload?.list || [];
        state.practitionerList[payload?.index].specialty_id = payload?.sp || null;
        state.practitionerList[payload?.index].sub_specialty_id = payload?.subSp || null;
      } else if (payload?.check === 'SPECIALITY_ID') {
        state.practitionerList[payload?.index].specialty_id = payload?.sp || null;
        state.practitionerList[payload?.index].sub_specialty_id = payload?.subSp || null;
      } else if (payload?.check === 'ADD_ITEM') {
        state.practitionerList = [...state.practitionerList, staffObj];
      } else if (payload?.check === 'DELETE_ITEM') {
        state.practitionerList = state.practitionerList?.filter((_, i) => i !== payload?.index);
      } else if (payload?.check === 'REPLACE_ARR') {
        state.practitionerList = payload.value;
      }
    },

    handleCreditSOSelectedItems: (state, { payload }) => {
      const logArr = [...state.creditSOLogsArr];

      if (payload?.check === 'addService') {
        var arr = [...state?.creditSelectedItems];
        const sIndex = arr.findIndex((item) => item?.code === payload?.item?.code && item?.type === 'Service');
        if (sIndex > -1) {
          // arr[sIndex].quantity++;
          var newValue = arr[sIndex].quantity + 1;

          state.creditSOLogsArr = addOrReplace(logArr, {
            check: 'addUpdate',
            id: `item_${sIndex}`,
            newLog: `Changed service SER-${payload?.item?.code} value of quantity from ${state.singleServiceOrderObj?.bill_services[sIndex]?.quantity} to ${newValue}`,
          });
        } else {
          arr.push({
            ...payload?.item,
            quantity: 1,
            staff_id: payload.docId,
            actual_quantity: 1,
            appt_qty: 0,
            type: 'Service',
          });
          state.creditSOLogsArr = addOrReplace(logArr, {
            check: 'addUpdate',
            id: `item_${sIndex}`,
            newLog: `New Service SER-${payload?.item?.code} added`,
          });
        }
        state.creditSelectedItems = arr;
      } else if (payload?.check === 'addPackage') {
        var arr = [...state?.creditSelectedItems];
        const pIndex = arr.findIndex((item) => item?.code === payload?.item?.code && item?.type === 'Package');
        if (pIndex > -1) {
          // arr[pIndex].quantity++;
          var newValue = arr[pIndex].quantity + 1;
          state.creditSOLogsArr = addOrReplace(logArr, {
            check: 'addUpdate',
            id: `item_${pIndex}`,
            newLog: `Changed Package PKG-${payload?.item?.code} value of quantity from ${state.singleServiceOrderObj?.bill_services[pIndex]?.quantity} to ${newValue}`,
          });
        } else {
          var serviceArr = [];

          payload?.packageServices?.map((si) => {
            serviceArr.push({ ...si, actual_quantity: si?.quantity, appt_qty: 0, type: 'Service' });
          });

          arr.push({
            ...payload?.item,
            quantity: 1,
            type: 'Package',
            services: serviceArr,
            staff_id: payload.docId,
          });
          state.creditSOLogsArr = addOrReplace(logArr, {
            check: 'addUpdate',
            id: `item_${pIndex}`,
            newLog: `New Package PKG-${payload?.item?.code} added`,
          });
        }
        state.creditSelectedItems = arr;
      } else if (payload?.check === 'calc') {
        const arr = [...state.creditSelectedItems];
        var c_id = payload?.c_id || '';
        var coInsMax = payload?.coInsMax || 0;
        var coInsPatientShare = payload?.coInsPatientShare;
        var isDamt = payload?.isDamt;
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
        } = invoiceCreditServicesCalc(arr, c_id, coInsPatientShare, coInsMax, isDamt);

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
        state.creditSelectedItems = newArr;
      } else if (payload?.check === 'qty') {
        var arr = [...state?.creditSelectedItems];
        var qtyValue = payload?.newValue > 0 ? Number(payload?.newValue) : 1;

        arr[payload?.index].quantity = qtyValue;
        state.creditSelectedItems = arr;
      } else if (payload?.check === 'discPercent') {
        var arr = [...state?.creditSelectedItems];
        arr[payload?.index].discount = payload?.newValue;
        state.creditSelectedItems = arr;
      } else if (payload?.check === 'discAmt') {
        var arr = [...state?.creditSelectedItems];
        arr[payload?.index].discount_amount = payload?.newValue;

        const discPercent =
          Number(payload.newValue) / (Number(arr[payload.index]?.price) * Number(arr[payload.index]?.quantity));
        arr[payload.index].discount = (discPercent * 100).toFixed(6);

        state.creditSelectedItems = arr;
      } else if (payload?.check === 'remove') {
        var arr = [...state?.creditSelectedItems];
        var newArr = arr?.filter((_, index) => index !== payload?.index);

        state.creditSelectedItems = newArr;
      } else if (payload?.check === 'empty') {
        state.creditSelectedItems = [];
        state.creditSOFooterObj = [];
      } else if (payload?.check === 'discInnerPercent') {
        let arr = [...state.creditSelectedItems];
        console.log('payload', payload);
        let index = arr.findIndex((v) => v.id === payload.itemId);

        arr[index].services[payload.index].discount = payload.newValue;
        state.creditSelectedItems = arr;
      } else if (payload?.check === 'discInnerAmt') {
        let arr = [...state.creditSelectedItems];
        let index = arr.findIndex((v) => v.id === payload.itemId);
        arr[index].services[payload.index].discount_amount = payload.newValue;

        const discPercent =
          Number(payload.newValue || 0) /
          (Number(arr[index].services[payload.index].price || 0) *
            Number(arr[index].services[payload.index].quantity || 0));
        arr[index].services[payload.index].discount = (discPercent * 100).toFixed(6);

        state.creditSelectedItems = arr;
      } else if (payload?.check === 'innerQty') {
        let arr = [...state.creditSelectedItems];
        let index = arr.findIndex((v) => v.id === payload.itemId);
        arr[index].services[payload.index].quantity = payload.newValue;

        var mainQty = arr[index].services[payload.index].quantity;
        var qtyValue = parseFloat(payload?.newValue);
        if (qtyValue > 0 && qtyValue <= mainQty) {
          arr[index].services[payload.index].appt_qty = qtyValue;
        } else {
          arr[index].services[payload.index].appt_qty = mainQty;
        }
        state.creditSelectedItems = arr;
      } else if (payload?.check === 'list') {
        state.creditSelectedItems = payload?.newList;

        state.creditSOFooterObj = payload?.fValue;
      } else {
        console.log('something went wrong.');
      }
    },
    handleCreditSOReset: (state, _) => {
      state.creditSOFooterObj = null;
      state.creditSelectedItems = [];
    },
  },

  extraReducers: {
    ['CreditServiceOrder/GetCreditSingleServiceOrder/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        const newObj = data?.data;
        if (state.singleServiceOrderObj?.status === 'Amend') {
          state.singleServiceOrderObj = {
            ...newObj,
            status: 'Amend',
          };
        } else {
          state.singleServiceOrderObj = newObj;
        }
      }
    },
    ['CreditServiceOrder/GetSOCreditServices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.soCreditServices = data;
      }
    },
    ['CreditServiceOrder/CreateServiceOrder/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['CreditServiceOrder/CreditUpdateServiceOrder/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['CreditServiceOrder/GetApprovedServiceOrderView/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.creditSelectedItems = data?.data?.bill_services;
      }
    },
  },
});

export const {
  handleSOCreditSelectedItems,
  handleSOCreditMultiDocSelectedItems,
  handleCreditSOSelectedItems,
  handleCreditPractitioners,
  handleCreditMultiPractitioners,
  handleCreditMultiDocServices,
  handleCreditSOReset,
} = CreditServiceOrderSlice.actions;

export default CreditServiceOrderSlice.reducer;
