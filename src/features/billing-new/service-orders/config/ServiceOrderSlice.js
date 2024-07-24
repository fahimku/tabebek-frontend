import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import { cashApproveItemsCalc, cashItemsCalculation } from 'src/utils/billingCalculations';

const ServiceOrderSlice = createSlice({
  name: 'serviceorder',
  initialState: {
    soFilterObj: {
      start_point: 0,
      limit: 10,
      appointment_id: '',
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
      order_number: '',
      status: '',
    },
    serviceOrderList: [],
    singlebillAppointmentList: [],
    serviceOrderStatus: false,
    footerTotalObj: null,
    selectedItemsList: [],
    serviceOrderCustomerList: [],
    serviceOrderPatientList: [],
    singleServiceOrderObj: null,
    soStaffList: [],
    soStaffSpList: [],
    fetchObj: {
      specialty_id: null,
      sub_specialty_id: null,
      staff_id: null,
      patient_id: null,
    },
    soPatient: {
      patient_id: null,
      is_group: false,
      is_multiple: false,
    },
    printObjectServiceOrderView: null,
    unallocatedPaymentList: [],
    totalUnallocatedAmt: 0,
    amendSOId: null,
  },
  reducers: {
    handleSOFilters: (state, { payload }) => {
      if (payload?.check === 'changeValue') {
        state.soFilterObj[payload?.name] = payload?.value;
      } else if (payload?.check === 'replaceObj') {
        state.soFilterObj = payload?.value;
      }
    },
    handlePrintObjectServiceOrderView: (state, { payload }) => {
      state.printObjectServiceOrderView = payload;
    },
    handleServiceOrderStatus: (state, { payload }) => {
      state.serviceOrderStatus = payload;
    },
    handleSOPatient: (state, { payload }) => {
      if (payload?.check === 'CHANGE_VALUE') {
        state.soPatient[payload?.name] = payload?.value;
      } else if (payload?.check === 'REPLACE_OBJ') {
        state.soPatient = payload;
      }
    },
    handleFetchObj: (state, { payload }) => {
      if (payload?.check === 'changeValue') {
        state.fetchObj[payload?.name] = payload?.value;
      } else if (payload?.check === 'spList') {
        state.soStaffSpList = payload?.value;
      } else if (payload?.check === 'replaceObj') {
        state.fetchObj = payload?.value;
      }
    },
    handleSOReset: (state, _) => {
      state.soStaffSpList = [];
      state.soStaffList = [];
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
    handleSOList: (state, { payload }) => {
      var newArr = [...state.serviceOrderList?.data];
      state.serviceOrderList.data = newArr?.filter((i) => i?.id !== payload);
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
    ['serviceorder/GetServiceOrders/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.serviceOrderList = data;
      }
    },
    ['serviceorder/GetSingleBillingAppointment/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singlebillAppointmentList = data?.data;
      }
    },
    ['serviceorder/DeleteServiceOrder/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['serviceorder/CancelServiceOrder/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['serviceorder/GetSingleServiceOrder/fulfilled']: (state, { payload: { data, status } }) => {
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
    ['serviceorder/GetRefrralServiceOrder/fulfilled']: (state, { payload: { data, status } }) => {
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
    ['serviceorder/GetApprovedServiceOrderView/fulfilled']: (state, { payload: { data, status } }) => {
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
    ['serviceorder/UpdateServiceOrder/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleServiceOrderObj = null;
        toast.success(data.message);
      }
    },
    ['serviceorder/OpeningBalanceApi/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['serviceorder/ServiceOrderCustomers/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.serviceOrderCustomerList = data?.data;
      }
    },
    ['serviceorder/ServiceOrderPatients/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.serviceOrderPatientList = data?.data;
      }
    },
    ['serviceorder/SOApprovedPrint/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        // toast.success(data.message);
      }
    },
    ['serviceorder/GetSOStaff/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.soStaffList = data?.data;
      }
    },
    ['serviceorder/SOStaffSp/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.soStaffSpList = data?.data;
      }
    },
    ['serviceorder/CreateServiceOrder/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['serviceorder/CloseOrHoldServiceOrder/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['serviceorder/ReOpenResumeServiceOrder/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['serviceorder/GetUnallocatedPayments/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.unallocatedPaymentList = data?.data?.filter((i) => i?.section !== 'Service Order Amount');
      }
    },
    ['serviceorder/AmendServiceOrder/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
  },
});

export const {
  handleSOFilters,
  handleServiceOrderStatus,
  handlePrintObjectServiceOrderView,
  handleFetchObj,
  handleSOPatient,
  handleSOReset,
  handleSOSelectedItems,
  handleUnallocateAmount,
  handleSOList,
  handleSOAmendObj,
} = ServiceOrderSlice.actions;

export default ServiceOrderSlice.reducer;
