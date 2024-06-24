import { createSlice } from '@reduxjs/toolkit';
import { cashApproveItemsCalc, cashItemsCalculation } from 'src/utils/billingCalculations';
import { serviceOrderInsCalc } from '../../insurance-service-order/utils';
import { invoiceCreditServicesCalc } from '../credit-service-order-detail/utils';
import { toast } from 'react-toastify';

const CreditServiceOrderSlice = createSlice({
  name: 'CreditServiceOrder',
  initialState: {
    insSOCustomer: [],
    creditSelectedItems: [],
    soCreditServices: [],
    creditSOFooterObj: null,
  },
  reducers: {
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
        } = invoiceCreditServicesCalc(arr, c_id, coInsPatientShare, coInsMax);

        coInsWithVat = totalPatientShare + totalPatientVat;
        netAmount = Number(coInsWithVat) - Number(totalVatExmpt);
        insurance_receivable = totalInsuranceBeforeVat - totalPatientShare;
        vaton_insurance_receivable = totalInsuranceVatAmount - totalPatientVat;
        net_insurance_receivable = insurance_receivable + vaton_insurance_receivable;

        state.creditSOFooterObj = {
          ...state.creditSOFooterObj,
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
        state.creditSelectedItems = newArr;
      } else if (payload?.check === 'qty') {
        var arr = [...state?.creditSelectedItems];
        var qtyValue = payload?.value > 0 ? Number(payload?.value) : 1;

        arr[payload?.index].quantity = qtyValue;
        state.creditSelectedItems = arr;
      } else if (payload?.check === 'remove') {
        var arr = [...state?.creditSelectedItems];
        var newArr = arr?.filter((_, index) => index !== payload?.index);

        state.creditSelectedItems = newArr;
      } else {
        console.log('something went wrong.');
      }
    },
    // handleCreditSOSelectedItems: (state, { payload }) => {
    //   if (payload?.check === 'addService') {
    //     var arr = [...state?.creditSelectedItems];
    //     const sIndex = arr.findIndex((item) => item?.code === payload?.item?.code && item?.type === 'Service');
    //     if (sIndex > -1) arr[sIndex].quantity++;
    //     else {
    //       arr.push({
    //         ...payload?.item,
    //         quantity: 1,
    //         actual_quantity: 1,
    //         appt_qty: 0,
    //         type: 'Service',
    //       });
    //     }
    //     state.creditSelectedItems = arr;
    //   } else if (payload?.check === 'remove') {
    //     var arr = [...state?.creditSelectedItems];
    //     var newArr = arr?.filter((_, index) => index !== payload?.index);

    //     state.creditSelectedItems = newArr;
    //   } else if (payload?.check === 'addPackage') {
    //     var arr = [...state?.creditSelectedItems];
    //     const pIndex = arr.findIndex((item) => item?.code === payload?.item?.code && item?.type === 'Package');
    //     if (pIndex > -1) {
    //       arr[pIndex].quantity++;
    //     } else {
    //       var serviceArr = [];
    //       payload?.packageServices?.map((si) => {
    //         serviceArr.push({ ...si, actual_quantity: si?.quantity, appt_qty: 0 });
    //       });
    //       arr.push({
    //         ...payload?.item,
    //         quantity: 1,
    //         type: 'Package',
    //         services: serviceArr,
    //       });
    //     }
    //     state.creditSelectedItems = arr;
    //   } else if (payload?.check === 'qty') {
    //     var arr = [...state?.creditSelectedItems];
    //     var qtyValue = payload?.value > 0 ? Number(payload?.value) : 1;

    //     arr[payload?.index].quantity = qtyValue;
    //     state.creditSelectedItems = arr;
    //   } else if (payload?.check === 'appQty') {
    //     var arr = [...state?.creditSelectedItems];
    //     var mainQty = arr[payload?.index].quantity;
    //     var qtyValue = parseFloat(payload?.value);
    //     if (qtyValue > 0 && qtyValue <= mainQty) {
    //       arr[payload?.index].appt_qty = qtyValue;
    //     } else {
    //       arr[payload?.index].appt_qty = mainQty;
    //     }

    //     state.creditSelectedItems = arr;
    //   } else if (payload?.check === 'discPercent') {
    //     var arr = [...state?.creditSelectedItems];
    //     arr[payload?.index].discount = payload?.value;
    //     state.creditSelectedItems = arr;
    //   } else if (payload?.check === 'discAmt') {
    //     var arr = [...state?.creditSelectedItems];
    //     arr[payload?.index].discount_amount = payload?.value;

    //     const discPercent =
    //       Number(payload.value) / (Number(arr[payload.index]?.price) * Number(arr[payload.index]?.quantity));
    //     arr[payload.index].discount = (discPercent * 100).toFixed(6);

    //     state.creditSelectedItems = arr;
    //   } else if (payload?.check === 'discInnerPercent') {
    //     var serviceArr = [...state?.creditSelectedItems[payload?.pkgIndex].services];

    //     serviceArr[payload.index].discount = payload.value;

    //     state.creditSelectedItems[payload?.pkgIndex].services = serviceArr;
    //   } else if (payload?.check === 'discInnerAmt') {
    //     var serviceArr = [...state?.creditSelectedItems[payload?.pkgIndex].services];
    //     serviceArr[payload.index].discount_amount = payload.value;

    //     const discPercent =
    //       Number(payload.value || 0) /
    //       (Number(serviceArr[payload.index]?.price || 0) * Number(serviceArr[payload.index]?.quantity || 0));
    //     serviceArr[payload.index].discount = (discPercent * 100).toFixed(6);

    //     state.creditSelectedItems[payload?.pkgIndex].services = serviceArr;
    //   } else if (payload?.check === 'innerQty') {
    //     var serviceArr = [...state?.creditSelectedItems[payload?.pkgIndex].services];

    //     var mainQty = serviceArr[payload?.index].quantity;
    //     var qtyValue = parseFloat(payload?.value);
    //     if (qtyValue > 0 && qtyValue <= mainQty) {
    //       serviceArr[payload?.index].appt_qty = qtyValue;
    //     } else {
    //       serviceArr[payload?.index].appt_qty = mainQty;
    //     }
    //     state.creditSelectedItems[payload?.pkgIndex].services = serviceArr;
    //   } else if (payload?.check === 'calc') {
    //     const { newArr, footerObj } = cashItemsCalculation(
    //       state?.creditSelectedItems,
    //       payload?.c_id,
    //       payload?.isDamt || false
    //     );
    //     state.footerTotalObj = footerObj;
    //     state.creditSelectedItems = newArr;
    //   } else if (payload?.check === 'aproveCalc') {
    //     const { newArr, footerObj } = cashApproveItemsCalc(state?.creditSelectedItems, payload?.c_id);
    //     state.footerTotalObj = footerObj;
    //     state.creditSelectedItems = newArr;
    //   } else if (payload?.check === 'remove') {
    //     var arr = [...state?.creditSelectedItems];
    //     var newArr = arr?.filter((_, index) => index !== payload?.index);

    //     state.creditSelectedItems = newArr;
    //   } else if (payload?.check === 'empty') {
    //     state.footerTotalObj = null;
    //     state.creditSelectedItems = [];
    //   } else if (payload?.check === 'list') {
    //     state.creditSelectedItems = payload?.newList;
    //   } else {
    //     console.log('something went wrong.');
    //   }
    // },
  },

  extraReducers: {
    ['CreditServiceOrder/GetSOInsuranceCustomers/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.insSOCustomer = data?.data;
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
  },
});

export const { handleCreditSOSelectedItems } = CreditServiceOrderSlice.actions;

export default CreditServiceOrderSlice.reducer;
