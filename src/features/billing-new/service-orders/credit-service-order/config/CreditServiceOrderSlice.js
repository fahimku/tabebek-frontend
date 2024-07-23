import { createSlice } from '@reduxjs/toolkit';
import { invoiceCreditServicesCalc } from '../credit-service-order-detail/utils';
import { toast } from 'react-toastify';
import { getFixedAmount } from 'src/constants/helper';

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
    creditSOFooterObj: null,
    practitionerList: [staffObj],
    multiPractitionerList: [staffObjMulti],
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
        state.practitionerList = payload;
      }
    },
    handleCreditSOSelectedItems: (state, { payload }) => {
      if (payload?.check === 'addService') {
        var arr = [...state?.creditSelectedItems];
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
        var qtyValue = payload?.value > 0 ? Number(payload?.value) : 1;

        arr[payload?.index].quantity = qtyValue;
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
      } else if (payload?.check === 'remove') {
        var arr = [...state?.creditSelectedItems];
        var newArr = arr?.filter((_, index) => index !== payload?.index);

        state.creditSelectedItems = newArr;
      } else if (payload?.check === 'empty') {
        state.creditSelectedItems = [];
        state.creditSOFooterObj = [];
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
  handleCreditSOSelectedItems,
  handleCreditPractitioners,
  handleCreditMultiPractitioners,
  handleCreditMultiDocServices,
  handleCreditSOReset,
} = CreditServiceOrderSlice.actions;

export default CreditServiceOrderSlice.reducer;
