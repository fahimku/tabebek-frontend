import { createSlice } from '@reduxjs/toolkit';
import { serviceOrderInsCalc } from '../utils';

const ServiceOrderInsuranceSlice = createSlice({
  name: 'SOInsurance',
  initialState: {
    insSOCustomer: [],
    insSelectedItems: [],
    soInsuranceServices: [],
    insSOFooterObj: null,
  },
  reducers: {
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
          });
        }
        state.insSelectedItems = arr;
      } else if (payload?.check === 'calc') {
        const arr = [...state.insSelectedItems];
        var c_id = payload?.c_id || '';
        var coInsMax = payload?.coInsMax || 0;
        var coInsPatientShare = payload?.coInsPatientShare;
        console.log({ arr, c_id, coInsMax, coInsPatientShare });

        var coInsWithVat = 0;
        var netAmount = 0;
        var insurance_receivable = 0;
        var vaton_insurance_receivable = 0;
        var net_insurance_receivable = 0;

        const {
          newArr,
          totalGrossAmount,
          totalDiscountAmount,
          totalBeforeVat,
          totalVatAmount,
          totalVatExmpt,

          totalInsuranceBeforeVat,
          totalInsuranceVatAmount,
          totalPatientShare,
          totalPatientVat,
          totalInsuranceReceivable,
          totalInsuranceReceivableVat,
        } = serviceOrderInsCalc(arr, c_id, coInsPatientShare, coInsMax);

        coInsWithVat = totalPatientShare + totalPatientVat;
        netAmount = Number(coInsWithVat) - Number(totalVatExmpt);
        insurance_receivable = totalInsuranceBeforeVat - totalPatientShare;
        vaton_insurance_receivable = totalInsuranceVatAmount - totalPatientVat;
        net_insurance_receivable = insurance_receivable + vaton_insurance_receivable;

        state.insSOFooterObj = {
          ...state.insSOFooterObj,
          gross_amount: parseFloat(totalGrossAmount),
          discount_amount: parseFloat(totalDiscountAmount),
          net_before_vat: parseFloat(totalBeforeVat),
          tax: parseFloat(totalVatAmount),
          // cash_invoice_information
          citizen_vat_exemption: parseFloat(totalVatExmpt),
          net_amount: parseFloat(netAmount),
          receipt_amount: parseFloat(netAmount),
          co_insurance_with_vat: parseFloat(coInsWithVat),
          co_insurance: parseFloat(totalPatientShare),
          vat_on_co_insurance: parseFloat(totalPatientVat),
          //...................
          care_points: 0,
          availabe_credit: 0,
          use_credit: 0,
          insurance_receivable: parseFloat(totalInsuranceReceivable),
          vat_on_insurance_receivable: parseFloat(totalInsuranceReceivableVat),
          net_insurance_receivable: parseFloat(net_insurance_receivable),
          coinsurance_patient_share: coInsPatientShare || '',
          coinsurance_maximum: coInsMax || '',
        };
        state.insSelectedItems = newArr;
      } else if (payload?.check === 'remove') {
        var arr = [...state?.insSelectedItems];
        var newArr = arr?.filter((_, index) => index !== payload?.index);

        state.insSelectedItems = newArr;
      } else {
        console.log('something went wrong.');
      }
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
  },
});

export const { handleInsSOSelectedItems } = ServiceOrderInsuranceSlice.actions;

export default ServiceOrderInsuranceSlice.reducer;
