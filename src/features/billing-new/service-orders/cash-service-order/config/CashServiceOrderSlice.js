import { createSlice, current } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import { cashItemsCalculation } from 'src/utils/billingCalculations';
import { addOrReplace } from 'src/utils/removeDuplicateValue';
import { cashSingleFooterCalc } from '../cash-so-single-detail';

const staffObj = {
  staff_id: null,
  staff_type: null,
  specialty_id: null,
  sub_specialty_id: null,
  spList: [],
};
const cashMultiStaffObj = {
  staff_id: null,
  staff_type: null,
  specialty_id: null,
  sub_specialty_id: null,
  spList: [],
  srAndPkgList: [],
};

const CashServiceOrderSlice = createSlice({
  name: 'cashSO',
  initialState: {
    singlebillAppointmentList: [],
    footerTotalObj: {
      quantity: 0,
      gross_amount: 0,
      discount_amount: 0,
      before_vat: 0,
      vat: 0,
      citizen_vat_exemption: 0,
      net_amount: 0,
    },
    selectedItemsList: [],
    serviceOrderCustomerList: [],
    serviceOrderPatientList: [],
    singleServiceOrderObj: null,
    printObjectServiceOrderView: null,
    amendSOId: null,
    practitionerList: [staffObj],
    cashMultiStaffList: [cashMultiStaffObj],
    soLoading: false,
    cashSOLogsArr: [],
    cashPkgDetails: {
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
    /*
    Author: Rizwan ullah
    By Single type
    */
    setSOLoading: (state, { payload }) => {
      state.soLoading = payload;
    },
    EmptyLogs: (state, { payload }) => {
      var obj = { ...state.singleServiceOrderObj };
      obj.service_order_log = [];
      state.singleServiceOrderObj = obj;
    },
    handlePractitioners: (state, { payload }) => {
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
        state.practitionerList = payload?.value;
      }
    },
    handleSOSelectedItems: (state, { payload }) => {
      //serviceInvest
      const logArr = [...state.cashSOLogsArr];
      if (payload?.check === 'addService') {
        var arr = [...(state?.selectedItemsList || [])];
        const sIndex = arr.findIndex((item) => item?.code === payload?.item?.code && item?.type === 'Service');
        if (sIndex > -1) {
          arr[sIndex].quantity = arr[sIndex].quantity + 1;
          state.cashSOLogsArr = addOrReplace(logArr, {
            check: 'addUpdate',
            id: `item_${sIndex}`,
            newLog: `Changed service SER-${payload?.item?.code} value of quantity from ${state.singleServiceOrderObj?.bill_services[sIndex]?.quantity} to ${arr[sIndex].quantity}`,
          });
        } else {
          var investArr = [];
          payload?.serviceInvest?.map((si) => {
            investArr.push({
              ...si,
              quantity: 1,
              discount_type: payload?.item?.discount_type || '%',
              type: 'Lab',
            });
          });

          arr.push({
            ...payload?.item,
            quantity: 1,
            actual_quantity: 1,
            appt_qty: 0,
            discount_type: payload?.item?.discount_type || '%',
            type: 'Service',
            investigations: investArr,
          });
          state.cashSOLogsArr = addOrReplace(logArr, {
            check: 'addUpdate',
            id: `item_${sIndex}`,
            newLog: `New Service SER-${payload?.item?.code} added`,
          });
        }
        state.selectedItemsList = arr;
      } else if (payload?.check === 'addPackage') {
        var arr = [...(state?.selectedItemsList || [])];
        const pIndex = arr.findIndex((item) => item?.code === payload?.item?.code && item?.type === 'Package');
        if (pIndex > -1) {
          arr[pIndex].quantity = arr[pIndex].quantity + 1;
          state.cashSOLogsArr = addOrReplace(logArr, {
            check: 'addUpdate',
            id: `item_${pIndex}`,
            newLog: `Changed Package PKG-${payload?.item?.code} value of quantity from ${state.singleServiceOrderObj?.bill_services[pIndex]?.quantity} to ${arr[pIndex].quantity}`,
          });
        } else {
          var serviceArr = [];
          payload?.packageServices?.map((si) => {
            serviceArr.push({
              ...si,
              actual_quantity: si?.quantity,
              appt_qty: 0,
              discount_type: si?.discount_type || '%',
              // max_discount: si?.discount,
              // max_discount_amount: si?.discount_amount,
            });
          });
          arr.push({
            ...payload?.item,
            quantity: 1,
            type: 'Package',
            services: serviceArr,
          });
          state.cashSOLogsArr = addOrReplace(logArr, {
            check: 'addUpdate',
            id: `item_${pIndex}`,
            newLog: `New Package PKG-${payload?.item?.code} added`,
          });
        }
        state.selectedItemsList = arr;
      } else if (payload?.check === 'price') {
        var arr = [...(state?.selectedItemsList || [])];
        arr[payload?.index].price = payload?.value;
        state.selectedItemsList = arr;
      } else if (payload?.check === 'qty') {
        var arr = [...(state?.selectedItemsList || [])];
        arr[payload?.index].quantity = Number(payload?.value);
        state.selectedItemsList = arr;
      } else if (payload?.check === 'appQty') {
        var arr = [...(state?.selectedItemsList || [])];
        var mainQty = arr[payload?.index].quantity;
        var qtyValue = parseFloat(payload?.value);
        if (qtyValue <= mainQty) {
          arr[payload?.index].appt_qty = qtyValue;
        } else {
          arr[payload?.index].appt_qty = mainQty;
        }

        state.selectedItemsList = arr;
      } else if (payload?.check === 'discType') {
        var arr = [...(state?.selectedItemsList || [])];
        arr[payload?.index].discount_type = payload?.value;
        state.selectedItemsList = arr;
      } else if (payload?.check === 'discPercent') {
        var arr = [...(state?.selectedItemsList || [])];
        arr[payload?.index].discount = payload?.value;
        state.selectedItemsList = arr;
      } else if (payload?.check === 'discAmt') {
        var arr = [...(state?.selectedItemsList || [])];
        arr[payload?.index].discount_amount = payload?.value;

        const discPercent =
          Number(payload.value) / (Number(arr[payload.index]?.price) * Number(arr[payload.index]?.quantity));
        arr[payload.index].discount = (discPercent * 100).toFixed(2);

        state.selectedItemsList = arr;
      } else if (payload?.check === 'innerPrice') {
        var serviceArr = [...state?.selectedItemsList[payload?.pkgIndex].services];

        serviceArr[payload.index].price = payload.value;

        state.selectedItemsList[payload?.pkgIndex].services = serviceArr;
      } else if (payload?.check === 'innerDiscType') {
        var serviceArr = [...state?.selectedItemsList[payload?.pkgIndex].services];

        serviceArr[payload.index].discount_type = payload.value;

        state.selectedItemsList[payload?.pkgIndex].services = serviceArr;
      } else if (payload?.check === 'discInnerPercent') {
        var serviceArr = [...state?.selectedItemsList[payload?.pkgIndex].services];

        serviceArr[payload.index].discount = payload.value;

        state.selectedItemsList[payload?.pkgIndex].services = serviceArr;
      } else if (payload?.check === 'discInnerAmt') {
        var serviceArr = [...state?.selectedItemsList[payload?.pkgIndex].services];
        serviceArr[payload.index].discount_amount = payload.value;

        const discPercent =
          Number(payload.value || 0) /
          (Number(serviceArr[payload.index]?.price || 0) * Number(serviceArr[payload.index]?.quantity || 0));
        serviceArr[payload.index].discount = (discPercent * 100).toFixed(2);

        state.selectedItemsList[payload?.pkgIndex].services = serviceArr;
      } else if (payload?.check === 'innerQty') {
        var serviceArr = [...state?.selectedItemsList[payload?.pkgIndex].services];

        var mainQty = serviceArr[payload?.index].quantity;
        var qtyValue = parseFloat(payload?.value);
        if (qtyValue > 0 && qtyValue <= mainQty) {
          serviceArr[payload?.index].appt_qty = qtyValue;
        } else {
          serviceArr[payload?.index].appt_qty = mainQty;
        }
        state.selectedItemsList[payload?.pkgIndex].services = serviceArr;
      } else if (payload?.check === 'calc') {
        const { newArr, footerObj } = cashItemsCalculation(state?.selectedItemsList, payload?.c_id);
        state.footerTotalObj = footerObj;
        state.selectedItemsList = newArr;
      } else if (payload?.check === 'remove') {
        var arr = [...(state?.selectedItemsList || [])];
        var newArr = arr?.filter((_, index) => index !== payload?.index);

        state.selectedItemsList = newArr;
      } else if (payload?.check === 'empty') {
        state.footerTotalObj = null;
        state.selectedItemsList = [];
        state.practitionerList = [staffObj];
      } else if (payload?.check === 'list') {
        // state.selectedItemsList =
        //   payload?.newList &&
        //   payload?.newList.length > 0 &&
        //   payload?.newList.map((val) => {
        //     const obj = { ...val };
        //     if (obj.type === 'Package') {
        //       obj.isChecked = false;
        //       obj.services = obj.services.map((item) => {
        //         return { ...item, isChecked: false };
        //       });
        //       return obj;
        //     } else {
        //       obj.isChecked = false;
        //       return obj;
        //     }
        //   });
        state.selectedItemsList = payload?.newList;
        state.footerTotalObj = payload?.fValue;
      } else if (payload?.check === 'checkbox') {
        var arr = [...(state?.selectedItemsList || [])];
        arr.map((item) => {
          let upObj = { ...item };
          payload?.value.map((val) => {
            if (val.id === upObj.id) {
              upObj.isChecked = true;
            } else {
              upObj.isChecked = false;
            }
          });
        });
        state.selectedItemsList = arr;
      } else {
        console.log('something went wrong.');
      }
    },
    /*
    Author: Rizwan ullah
    By Mylti type
    */
    handleCashMultiStaff: (state, { payload }) => {
      if (payload?.check === 'STAFF_ID') {
        state.cashMultiStaffList[payload?.index].staff_id = payload?.staff_id || null;
        state.cashMultiStaffList[payload?.index].staff_type = payload?.staff_type || null;
        state.cashMultiStaffList[payload?.index].spList = payload?.list || [];
        state.cashMultiStaffList[payload?.index].specialty_id = payload?.sp || null;
        state.cashMultiStaffList[payload?.index].sub_specialty_id = payload?.subSp || null;
      } else if (payload?.check === 'SPECIALITY_ID') {
        state.cashMultiStaffList[payload?.index].specialty_id = payload?.sp || null;
        state.cashMultiStaffList[payload?.index].sub_specialty_id = payload?.subSp || null;
      } else if (payload?.check === 'ADD_ITEM') {
        state.cashMultiStaffList = [...state.cashMultiStaffList, cashMultiStaffObj];
      } else if (payload?.check === 'DELETE_ITEM') {
        state.cashMultiStaffList = state.cashMultiStaffList?.filter((_, i) => i !== payload?.index);
      } else if (payload?.check === 'REPLACE_ARR') {
        state.cashMultiStaffList = payload;
      }
    },
    handleCashMultiStaffServices: (state, { payload }) => {
      if (payload?.check === 'ADD_SERVICE') {
        var arr = [...state.cashMultiStaffList[payload?.index]?.srAndPkgList];
        const sIndex = arr.findIndex((item) => item?.code === payload?.newValue?.code && item?.type === 'Service');
        if (sIndex > -1) arr[sIndex].quantity++;
        else {
          arr.push({
            ...payload?.newValue,
            quantity: 1,
            actual_quantity: 1,
            appt_qty: 0,
            discount_type: payload?.newValue?.discount_type || '%',
            type: 'Service',
          });
        }
        state.cashMultiStaffList[payload?.index].srAndPkgList = arr;
      } else if (payload?.check === 'ADD_PACKAGE') {
        var arr = [...state.cashMultiStaffList[payload?.index]?.srAndPkgList];
        const pIndex = arr.findIndex((item) => item?.code === payload?.newValue?.code && item?.type === 'Package');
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
            ...payload?.newValue,
            quantity: 1,
            type: 'Package',
            services: serviceArr,
          });
        }
        state.cashMultiStaffList[payload?.index].srAndPkgList = arr;
      } else if (payload?.check === 'PRICE_QTY') {
        var arr = [...state.cashMultiStaffList[payload?.index]?.srAndPkgList];
        arr[payload?.itemIndex].price = payload?.value;

        state.cashMultiStaffList[payload?.index].srAndPkgList = arr;
      } else if (payload?.check === 'MAIN_QTY') {
        var arr = [...state.cashMultiStaffList[payload?.index]?.srAndPkgList];
        var qtyValue = payload?.value > 0 ? Number(payload?.value) : 1;
        arr[payload?.itemIndex].quantity = qtyValue;

        state.cashMultiStaffList[payload?.index].srAndPkgList = arr;
      } else if (payload?.check === 'MAIN_DISC_TYPE') {
        var arr = [...state.cashMultiStaffList[payload?.index]?.srAndPkgList];
        arr[payload?.itemIndex].discount_type = payload?.value;

        state.cashMultiStaffList[payload?.index].srAndPkgList = arr;
      } else if (payload?.check === 'MAIN_DISC') {
        var arr = [...state.cashMultiStaffList[payload?.index]?.srAndPkgList];
        arr[payload?.itemIndex].discount = payload?.value;

        state.cashMultiStaffList[payload?.index].srAndPkgList = arr;
      } else if (payload?.check === 'MAIN_DISC_AMOUNT') {
        var arr = [...state.cashMultiStaffList[payload?.index]?.srAndPkgList];
        arr[payload?.itemIndex].discount_amount = payload?.value;
        const discPercent =
          Number(payload.value) / (Number(arr[payload.itemIndex]?.price) * Number(arr[payload.itemIndex]?.quantity));
        arr[payload.itemIndex].discount = (discPercent * 100).toFixed(2);

        state.cashMultiStaffList[payload?.index].srAndPkgList = arr;
      } else if (payload?.check === 'INNER_DISC_TYPE') {
        var arr = [...state.cashMultiStaffList[payload?.index]?.srAndPkgList[payload?.pkgIndex]?.services];
        arr[payload?.itemIndex].discount_type = payload?.value;

        state.cashMultiStaffList[payload?.index].srAndPkgList[payload?.pkgIndex].services = arr;
      } else if (payload?.check === 'INNER_DISC') {
        var arr = [...state.cashMultiStaffList[payload?.index]?.srAndPkgList[payload?.pkgIndex]?.services];
        arr[payload?.itemIndex].discount = payload?.value;

        state.cashMultiStaffList[payload?.index].srAndPkgList[payload?.pkgIndex].services = arr;
      } else if (payload?.check === 'INNER_DISC_AMOUNT') {
        var arr = [...state.cashMultiStaffList[payload.index].srAndPkgList[payload?.pkgIndex].services];
        arr[payload.itemIndex].discount_amount = payload.value;

        const discPercent =
          Number(payload.value || 0) /
          (Number(arr[payload.itemIndex]?.price || 0) * Number(arr[payload.itemIndex]?.quantity || 0));
        arr[payload.itemIndex].discount = (discPercent * 100).toFixed(2);

        state.cashMultiStaffList[payload.index].srAndPkgList[payload?.pkgIndex].services = arr;
      } else if (payload?.check === 'CASH_MULTI_CALC') {
        const arr = [...state.cashMultiStaffList];
        var combinObj = {
          quantity: 0,
          gross_amount: 0,
          discount_amount: 0,
          before_vat: 0,
          vat: 0,
          citizen_vat_exemption: 0,
          net_amount: 0,
        };
        arr?.map((secItem, index) => {
          const { newArr, footerObj } = cashItemsCalculation(secItem?.srAndPkgList, payload?.c_id);
          combinObj = {
            quantity: combinObj?.quantity + footerObj?.quantity,
            gross_amount: combinObj?.gross_amount + footerObj?.gross_amount,
            discount_amount: combinObj?.discount_amount + footerObj?.discount_amount,
            before_vat: combinObj?.before_vat + footerObj?.before_vat,
            vat: combinObj?.vat + footerObj?.vat,
            citizen_vat_exemption: combinObj?.citizen_vat_exemption + footerObj?.citizen_vat_exemption,
            net_amount: combinObj?.net_amount + footerObj?.net_amount,
          };

          arr[index].srAndPkgList = newArr;
        });
        state.footerTotalObj = combinObj;
        state.cashMultiStaffList = arr;
      } else if (payload?.check === 'DELETE') {
        var arr = [...state.cashMultiStaffList[payload?.index]?.srAndPkgList];
        var newArr = arr?.filter((_, index) => index !== payload?.itemIndex);

        state.cashMultiStaffList[payload?.index].srAndPkgList = newArr;
      } else if (payload?.check === 'EMPTY_INDEXED_ARR') {
        state.cashMultiStaffList[payload?.index].srAndPkgList = [];
      } else if (payload?.check === 'REPLACE_ARR') {
        state.cashMultiStaffList = payload?.value;
        state.footerTotalObj = payload?.fValue;
      } else if (payload?.check === 'EMPTY') {
        state.footerTotalObj = {
          quantity: 0,
          gross_amount: 0,
          discount_amount: 0,
          before_vat: 0,
          vat: 0,
          citizen_vat_exemption: 0,
          net_amount: 0,
        };
        state.cashMultiStaffList = [cashMultiStaffObj];
      }
    },

    handlePrintObjectServiceOrderView: (state, { payload }) => {
      state.printObjectServiceOrderView = payload;
    },
    handleSOAmendObj: (state, { payload }) => {
      if (payload?.check === 'amendObj') {
        state.amendSOId = state.singleServiceOrderObj?.id;
        var newObj = {
          ...state.singleServiceOrderObj,
          status: 'Amend',
        };
        // delete newObj.id;
        state.singleServiceOrderObj = newObj;
      } else if (payload?.check === 'reset') {
        state.amendSOId = null;
      }
    },
    handleSOCashLogs: (state, { payload }) => {
      const arr = [...state.cashSOLogsArr];
      if (payload.check === 'addUpdate') {
        state.cashSOLogsArr = addOrReplace(arr, payload);
      } else {
        state.cashSOLogsArr = [];
      }
    },
    handleCashSOReset: (state, _) => {
      state.amendSOId = null;
      state.singleServiceOrderObj = null;
      state.selectedItemsList = [];
      state.practitionerList = [staffObj];
      state.cashMultiStaffList = [cashMultiStaffObj];
      state.footerTotalObj = {
        quantity: 0,
        gross_amount: 0,
        discount_amount: 0,
        before_vat: 0,
        vat: 0,
        citizen_vat_exemption: 0,
        net_amount: 0,
      };
      state.cashSOLogsArr = [];
    },
  },

  extraReducers: {
    ['cashso/GetSingleBillingAppointment/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singlebillAppointmentList = data?.data;
      }
    },
    ['cashso/GetSingleServiceOrder/fulfilled']: (state, { payload: { data, status } }) => {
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
    ['cashso/GetRefrralServiceOrder/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleServiceOrderObj = data?.data;
      }
    },
    ['cashso/GetApprovedServiceOrderView/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleServiceOrderObj = data?.data;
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
        } = cashSingleFooterCalc(data?.data);

        state.cashPkgDetails = {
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
    ['cashso/UpdateCashServiceOrder/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleServiceOrderObj = null;
        toast.success(data.message);
      }
    },
    ['cashso/SoItemMoveBulk/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['cashso/OpeningBalanceApi/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['cashso/ServiceOrderCustomers/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.serviceOrderCustomerList = data?.data;
      }
    },
    ['cashso/ServiceOrderPatients/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.serviceOrderPatientList = data?.data;
      }
    },
    ['cashso/SOApprovedPrint/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        // toast.success(data.message);
      }
    },
    ['cashso/CreateCashServiceOrder/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['cashso/CloseOrHoldServiceOrder/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['cashso/ReOpenResumeServiceOrder/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['cashso/AmendCashServiceOrder/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['cashso/BranchSOInvestigation/fulfilled']: (_, { payload: { data, status } }) => {
      // if (status === 200) {
      //   toast.success(data.message);
      // }
    },
  },
});

export const {
  EmptyLogs,
  setSOLoading,
  handlePractitioners,
  handleSOSelectedItems,
  handleUnallocateAmount,
  handleCashMultiStaff,
  handleCashMultiStaffServices,
  handlePrintObjectServiceOrderView,
  handleSOCashLogs,
  handleCashSOReset,
  handleSOAmendObj,
} = CashServiceOrderSlice.actions;

export default CashServiceOrderSlice.reducer;
