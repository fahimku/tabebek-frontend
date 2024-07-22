import { createSlice, current } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import { cashApproveItemsCalc, cashItemsCalculation } from 'src/utils/billingCalculations';

const staffObj = {
  staff_id: null,
  staff_type: null,
  specialty_id: null,
  sub_specialty_id: null,
  spList: [],
};

const CashServiceOrderSlice = createSlice({
  name: 'cashSO',
  initialState: {
    singlebillAppointmentList: [],
    serviceOrderStatus: false,
    footerTotalObj: null,
    selectedItemsList: [],
    serviceOrderCustomerList: [],
    serviceOrderPatientList: [],
    singleServiceOrderObj: null,
    printObjectServiceOrderView: null,
    unallocatedPaymentList: [],
    totalUnallocatedAmt: 0,
    amendSOId: null,
    practitionerList: [staffObj],
  },
  reducers: {
    handlePractitioners: (state, { payload }) => {
      if (payload?.check === 'STAFF_ID') {
        state.practitionerList[payload?.index].staff_id = payload?.staff_id || null;
        state.practitionerList[payload?.index].staff_type = payload?.staff_type || null;
        state.practitionerList[payload?.index].spList = payload?.list || [];
        state.practitionerList[payload?.index].specialty_id = payload?.sp || null;
        state.practitionerList[payload?.index].sub_specialty_id = payload?.subSp || null;
      } else if (payload?.check === 'SPECIALITY_ID') {
        console.log(current(state.practitionerList), payload);
        state.practitionerList[payload?.index].specialty_id = payload?.sp || null;
        state.practitionerList[payload?.index].sub_specialty_id = payload?.subSp || null;
      } else if (payload?.check === 'ADD_ITEM') {
        state.practitionerList = [...state.practitionerList, staffObj];
      } else if (payload?.check === 'DELETE_ITEM') {
        state.practitionerList = state.practitionerList?.filter((_, i) => i !== payload?.index);
      } else if (payload?.check === 'REPLACE_ARR') {
        state.practitionerList = payload;
      }
    },
    handlePrintObjectServiceOrderView: (state, { payload }) => {
      state.printObjectServiceOrderView = payload;
    },
    handleServiceOrderStatus: (state, { payload }) => {
      state.serviceOrderStatus = payload;
    },
    handleSOReset: (state, _) => {
      state.totalUnallocatedAmt = 0;
      state.unallocatedPaymentList = [];
      state.amendSOId = null;
      state.singleServiceOrderObj = null;
      state.selectedItemsList = [];
      state.footerTotalObj = null;
      state.fetchObj = {
        specialty_id: null,
        sub_specialty_id: null,
        staff_id: null,
        patient_id: null,
      };
    },
    handleSOSelectedItems: (state, { payload }) => {
      if (payload?.check === 'addService') {
        var arr = [...state?.selectedItemsList];
        const sIndex = arr.findIndex((item) => item?.code === payload?.item?.code && item?.type === 'Service');
        if (sIndex > -1) arr[sIndex].quantity++;
        else {
          arr.push({
            ...payload?.item,
            quantity: 1,
            actual_quantity: 1,
            appt_qty: 0,
            type: 'Service',
          });
        }
        state.selectedItemsList = arr;
      } else if (payload?.check === 'addPackage') {
        var arr = [...state?.selectedItemsList];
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
            type: 'Package',
            services: serviceArr,
          });
        }
        state.selectedItemsList = arr;
      } else if (payload?.check === 'qty') {
        var arr = [...state?.selectedItemsList];
        var qtyValue = payload?.value > 0 ? Number(payload?.value) : 1;

        arr[payload?.index].quantity = qtyValue;
        state.selectedItemsList = arr;
      } else if (payload?.check === 'appQty') {
        var arr = [...state?.selectedItemsList];
        var mainQty = arr[payload?.index].quantity;
        var qtyValue = parseFloat(payload?.value);
        if (qtyValue > 0 && qtyValue <= mainQty) {
          arr[payload?.index].appt_qty = qtyValue;
        } else {
          arr[payload?.index].appt_qty = mainQty;
        }

        state.selectedItemsList = arr;
      } else if (payload?.check === 'discPercent') {
        var arr = [...state?.selectedItemsList];
        arr[payload?.index].discount = payload?.value;
        state.selectedItemsList = arr;
      } else if (payload?.check === 'discAmt') {
        var arr = [...state?.selectedItemsList];
        arr[payload?.index].discount_amount = payload?.value;

        const discPercent =
          Number(payload.value) / (Number(arr[payload.index]?.price) * Number(arr[payload.index]?.quantity));
        arr[payload.index].discount = (discPercent * 100).toFixed(6);

        state.selectedItemsList = arr;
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
        serviceArr[payload.index].discount = (discPercent * 100).toFixed(6);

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
        const { newArr, footerObj } = cashItemsCalculation(
          state?.selectedItemsList,
          payload?.c_id,
          payload?.isDamt || false
        );
        state.footerTotalObj = footerObj;
        state.selectedItemsList = newArr;
      } else if (payload?.check === 'aproveCalc') {
        const { newArr, footerObj } = cashApproveItemsCalc(state?.selectedItemsList, payload?.c_id);
        state.footerTotalObj = footerObj;
        state.selectedItemsList = newArr;
      } else if (payload?.check === 'remove') {
        var arr = [...state?.selectedItemsList];
        var newArr = arr?.filter((_, index) => index !== payload?.index);

        state.selectedItemsList = newArr;
      } else if (payload?.check === 'empty') {
        state.footerTotalObj = null;
        state.selectedItemsList = [];
      } else if (payload?.check === 'list') {
        state.selectedItemsList = payload?.newList;
      } else {
        console.log('something went wrong.');
      }
    },
    handleUnallocateAmount: (state, { payload }) => {
      if (payload?.check === 'allowAmt') {
        var newArr = [...state.unallocatedPaymentList];
        newArr[payload?.index].allocate_amount = payload?.newValue;
        state.totalUnallocatedAmt = newArr.reduce((a, c) => a + parseFloat(c?.allocate_amount), 0);
        state.unallocatedPaymentList = newArr;
      } else if (payload?.check === 'fillAllow') {
        state.totalUnallocatedAmt = payload?.advanceAmt;
      } else if (payload?.check === 'empty') {
        state.totalUnallocatedAmt = 0;
        state.unallocatedPaymentList = [];
      }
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
  },

  extraReducers: {
    ['cashso/GetSingleBillingAppointment/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singlebillAppointmentList = data?.data;
      }
    },
    ['cashso/CancelServiceOrder/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['cashso/GetSingleServiceOrder/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        if (state.singleServiceOrderObj?.status === 'Amend') {
          state.singleServiceOrderObj = {
            ...data?.data,
            status: 'Amend',
          };
        } else {
          state.singleServiceOrderObj = data?.data;
        }
        var arr = data?.data?.bill_services?.map((item) => {
          return {
            ...item,
            discount: item?.implement_discount,
            discount_amount: item?.implement_discount_amount,
            appt_qty: 0,
          };
        });
        state.selectedItemsList = arr;
      }
    },
    ['cashso/GetRefrralServiceOrder/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleServiceOrderObj = data?.data;
        var arr = data?.data?.bill_services?.map((item) => {
          return {
            ...item,
            discount: item?.implement_discount,
            discount_amount: item?.implement_discount_amount,
          };
        });
        state.selectedItemsList = arr;
      }
    },
    ['cashso/GetApprovedServiceOrderView/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleServiceOrderObj = data?.data;
        state.selectedItemsList = data?.data?.bill_services;
        var quantity = 0;
        var grossAmount = 0;
        var discountAmount = 0;
        var beforeVat = 0;
        var vat = 0;
        var vatExemption = 0;
        var netAmount = 0;
        data?.data?.bill_services?.map((i) => {
          quantity += i?.quantity;
          grossAmount += i?.gross_amount;
          discountAmount += i?.discount_amount;
          beforeVat += i?.before_vat;
          vat += i?.vat;
          vatExemption += i?.vat_exemption;
          netAmount += i?.net_amount;
        });
        state.footerTotalObj = {
          quantity,
          gross_amount: grossAmount,
          discount_amount: discountAmount,
          before_vat: beforeVat,
          vat,
          citizen_vat_exemption: vatExemption,
          net_amount: netAmount,
        };
      }
    },
    ['cashso/UpdateServiceOrder/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleServiceOrderObj = null;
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
    ['cashso/CreateServiceOrder/fulfilled']: (_, { payload: { data, status } }) => {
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
    ['cashso/GetUnallocatedPayments/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.unallocatedPaymentList = data?.data?.filter((i) => i?.section !== 'Service Order Amount');
      }
    },
    ['cashso/AmendServiceOrder/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
  },
});

export const {
  handlePractitioners,
  handleServiceOrderStatus,
  handlePrintObjectServiceOrderView,
  handleSOReset,
  handleSOSelectedItems,
  handleUnallocateAmount,
  handleSOAmendObj,
} = CashServiceOrderSlice.actions;

export default CashServiceOrderSlice.reducer;
