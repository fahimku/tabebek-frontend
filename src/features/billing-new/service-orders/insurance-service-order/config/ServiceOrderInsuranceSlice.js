import { createSlice } from '@reduxjs/toolkit';
import { serviceOrderInsCalc } from '../utils';
import { toast } from 'react-toastify';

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

const ServiceOrderInsuranceSlice = createSlice({
  name: 'SOInsurance',
  initialState: {
    insSOCustomer: [],
    insSelectedItems: [],
    soInsuranceServices: [],
    insSOFooterObj: null,
    insSOObj: null,
    insStaffList: [staffObj],
    soInsLoading: false,
  },
  reducers: {
    setInsSOLoading: (state, { payload }) => {
      state.soInsLoading = payload;
    },
    handleSOStaffList: (state, { payload }) => {
      if (payload?.check === 'STAFF_ID') {
        state.insStaffList[payload?.index].staff_id = payload?.staff_id || null;
        state.insStaffList[payload?.index].staff_type = payload?.staff_type || null;
        state.insStaffList[payload?.index].spList = payload?.list || [];
        state.insStaffList[payload?.index].specialty_id = payload?.sp || null;
        state.insStaffList[payload?.index].sub_specialty_id = payload?.subSp || null;
      } else if (payload?.check === 'SPECIALITY_ID') {
        state.insStaffList[payload?.index].specialty_id = payload?.sp || null;
        state.insStaffList[payload?.index].sub_specialty_id = payload?.subSp || null;
      } else if (payload?.check === 'ADD_ITEM') {
        state.insStaffList = [...state.insStaffList, staffObj];
      } else if (payload?.check === 'DELETE_ITEM') {
        state.insStaffList = state.insStaffList?.filter((_, i) => i !== payload?.index);
      } else if (payload?.check === 'REPLACE_ARR') {
        state.insStaffList = payload?.value;
      }
    },
    handleInsSOSelectedItems: (state, { payload }) => {
      if (payload?.check === 'addService') {
        var arr = [...state?.insSelectedItems];
        const sIndex = arr.findIndex((item) => item?.code === payload?.item?.code && item?.type === 'Service');
        if (sIndex > -1) arr[sIndex].quantity++;
        else {
          arr.push({
            ...payload?.item,
            quantity: 1,
            actual_quantity: 1,
            appt_qty: 0,
            type: 'Service',
            vat_exemption: 0,
            before_vat: 0,
          });
        }
        state.insSelectedItems = arr;
      } else if (payload?.check === 'qty') {
        var arr = [...state?.insSelectedItems];
        var qtyValue = payload?.value > 0 ? Number(payload?.value) : 1;

        arr[payload?.index].quantity = qtyValue;
        state.insSelectedItems = arr;
      } else if (payload?.check === 'discPercent') {
        var arr = [...state?.insSelectedItems];
        arr[payload?.index].discount = payload?.value;
        state.insSelectedItems = arr;
      } else if (payload?.check === 'discAmt') {
        var arr = [...state?.insSelectedItems];
        arr[payload?.index].discount_amount = payload?.value;

        const discPercent =
          Number(payload.value) / (Number(arr[payload.index]?.price) * Number(arr[payload.index]?.quantity));
        arr[payload.index].discount = (discPercent * 100).toFixed(6);

        state.insSelectedItems = arr;
      } else if (payload?.check === 'calc') {
        const arr = [...state.insSelectedItems];
        var c_id = payload?.c_id || '';
        var coInsMax = payload?.coInsMax || 0;
        var coInsPatientShare = payload?.coInsPatientShare;
        var isDamt = payload?.isDamt || false;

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
        } = serviceOrderInsCalc(arr, c_id, coInsPatientShare, coInsMax, isDamt);

        var coInsWithVat = totalPatientShare + totalPatientVat;
        var netAmt = coInsWithVat - totalPatientVat;
        var netInsReceivable = totalInsuranceReceivable + totalInsuranceReceivableVat;

        state.insSOFooterObj = {
          ...state.insSOFooterObj,
          gross_amount: parseFloat(totalGrossAmount),
          discount_amount: parseFloat(totalDiscountAmount),
          net_before_vat: parseFloat(totalBeforeVat),
          tax: parseFloat(totalVatAmount),
          // ..................
          citizen_vat_exemption: parseFloat(totalVatExmpt),
          net_amount: parseFloat(netAmt),
          quantity: totalQty,
          receipt_amount: parseFloat(netAmt),
          co_insurance_with_vat: parseFloat(coInsWithVat),
          co_insurance: parseFloat(totalPatientShare),
          vat_on_co_insurance: parseFloat(totalPatientVat),
          //...................
          care_points: 0,
          availabe_credit: 0,
          use_credit: 0,
          insurance_receivable: parseFloat(totalInsuranceReceivable),
          vat_on_insurance_receivable: parseFloat(totalInsuranceReceivableVat),
          net_insurance_receivable: parseFloat(netInsReceivable),
          coinsurance_patient_share: coInsPatientShare || '',
          coinsurance_maximum: coInsMax || '',
        };
        state.insSelectedItems = newArr;
      } else if (payload?.check === 'remove') {
        var arr = [...state?.insSelectedItems];
        var newArr = arr?.filter((_, index) => index !== payload?.index);

        state.insSelectedItems = newArr;
      } else if (payload?.check === 'empty') {
        state.insSOFooterObj = null;
        state.insSelectedItems = [];
      } else if (payload?.check === 'list') {
        state.insSelectedItems = payload?.newList;
      } else {
        console.log('something went wrong.');
      }
    },
    handleInsSOReset: (state, { payload }) => {
      state.insSOObj = null;
      state.insSOFooterObj = null;
      state.insSelectedItems = [];
    },
  },

  extraReducers: {
    ['SOInsurance/GetSOInsuranceCustomers/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.insSOCustomer = data?.data;
      }
    },
    ['SOInsurance/GetSOInsuranceServices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.soInsuranceServices = data;
      }
    },
    ['SOInsurance/CreateInsSO/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['SOInsurance/UpdateInsSO/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.insSOObj = null;
        toast.success(data.message);
      }
    },
    ['SOInsurance/GetInsServiceOrder/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.insSOObj = data?.data;
        // if (state.singleServiceOrderObj?.status === 'Amend') {
        //   state.singleServiceOrderObj = {
        //     ...data?.data,
        //     status: 'Amend',
        //   };
        // } else {
        //   state.singleServiceOrderObj = data?.data;
        // }
        var arr = data?.data?.bill_services?.map((item) => {
          return {
            ...item,
            appt_qty: 0,
          };
        });
        state.insSelectedItems = arr;
      }
    },
    ['SOInsurance/InsSoView/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        var newObj = data?.data;
        state.insSOObj = newObj;
        state.insSelectedItems = newObj?.bill_services;

        state.insSOFooterObj = {
          ...state.insSOFooterObj,
          gross_amount: newObj?.gross_amt,
          discount_amount: newObj?.discount_amt,
          net_before_vat: newObj?.before_vat_amt,
          tax: newObj?.vat_amt,
          // ..................
          citizen_vat_exemption: newObj?.vat_exempt_amt,
          net_amount: newObj?.grand_total,
          quantity: newObj?.quantity,
          receipt_amount: newObj?.cash_so_information?.receipt_amount,
          co_insurance_with_vat: newObj?.cash_so_information?.co_insurance_with_vat,
          co_insurance: newObj?.cash_so_information?.co_insurance,
          vat_on_co_insurance: newObj?.cash_so_information?.vat_on_co_insurance,
          //...................
          care_points: 0,
          availabe_credit: 0,
          use_credit: 0,
          insurance_receivable: newObj?.insurance_so_information?.insurance_receivable,
          vat_on_insurance_receivable: newObj?.insurance_so_information?.vat_on_insurance_receivable,
          net_insurance_receivable: newObj?.insurance_so_information?.net_insurance_receivable,
        };
      }
    },
  },
});

export const { setInsSOLoading, handleSOStaffList, handleInsSOSelectedItems, handleInsSOReset } =
  ServiceOrderInsuranceSlice.actions;

export default ServiceOrderInsuranceSlice.reducer;
