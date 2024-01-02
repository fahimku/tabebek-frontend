import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import {
  getDiscountAmount,
  getDiscountPercent,
  getFixedAmount,
  getGrossAmount,
  invoiceCreditServicesCalc,
  invoiceInsuranceServicesCalc,
  invoiceServicesCalc,
} from 'src/constants/helper';

const CreateInvoiceSlice = createSlice({
  name: 'createinvoice',
  initialState: {
    invoiceDataObj: { services: [] },
    AssignedServices: [],
  },
  reducers: {
    handleCreateInvTable: (state, { payload }) => {
      var newArr = [...state?.AssignedServices];
      if (payload?.check === 'checkUnCheckList') {
        newArr?.map((item) => {
          const bFound = payload.selectedRows?.find((bItem) => bItem.id === item.id);
          if (bFound) {
            item.checkbox_status = true;
          } else {
            item.checkbox_status = false;
          }
        });
        state.invoiceDataObj.services = newArr;
      } else if (payload?.check === 'qty') {
        var indexedArr = newArr[payload.index];
        indexedArr.quantity = payload.newValue;
        var newQty = payload.newValue !== '' ? parseInt(payload.newValue) : 0;

        if (payload.newValue !== '') {
          var newDiscountAmt = getDiscountAmount(indexedArr.discount, newQty, indexedArr.price);
          indexedArr.discount_amount = newDiscountAmt;
        } else {
          indexedArr.discount = 0;
          indexedArr.discount_amount = 0;
        }

        state.invoiceDataObj.services = newArr;
      } else if (payload?.check === 'disc') {
        newArr[payload.index].discount = payload.newValue;
        var newDiscountAmt = getDiscountAmount(payload?.newValue, payload?.item?.quantity, payload.item.price);
        newArr[payload.index].discount_amount = newDiscountAmt;

        state.invoiceDataObj.services = newArr;
      } else if (payload?.check === 'discAmt') {
        newArr[payload.index].discount_amount = payload.newValue;
        var newDiscount = getDiscountPercent(payload?.newValue, payload?.item?.quantity, payload.item?.price);
        newArr[payload.index].discount = newDiscount;

        state.invoiceDataObj.services = newArr;
      } else if (payload?.check === 'add') {
        const index = newArr.findIndex(
          (item) =>
            item?.service_code === payload?.item?.service_code &&
            item?.service_type === payload?.item?.service_type_information?.title
        );
        if (index === -1) {
          if (payload?.listType === 'Package') {
            payload?.singlePkgServiceList?.map((packageItem) => {
              const index1 = newArr.findIndex(
                (item) =>
                  item?.service_code === packageItem?.service_code &&
                  item?.type === packageItem?.type &&
                  item?.package_id === packageItem?.package_id
              );
              if (index1 === -1) {
                newArr.push({
                  ...packageItem,
                  selectType: 'new',
                  dummyDisc: packageItem?.discount,
                  dummyDiscAmt: packageItem?.discount_amount,
                  service_id: packageItem?.id,
                  package_id: packageItem?.package_id,
                  checkbox_status: true,
                  // service_type: 'Package',
                });
              } else {
                newArr[index1].quantity = newArr[index1].quantity + Number(packageItem?.quantity);

                const newDiscountAmt = getDiscountAmount(
                  newArr[index1].discount || 0,
                  newArr[index1].quantity,
                  newArr[index1].price || 0
                );

                newArr[index1].discount_amount = newDiscountAmt;
              }
            });
          } else {
            newArr.push({
              ...payload?.item,
              selectType: 'new',
              dummyDisc: payload?.item?.discount,
              dummyDiscAmt: payload?.item?.discount_amount,
              service_id: payload?.item?.id,
              package_id: payload?.item?.package_id,
              checkbox_status: true,
              // service_type: 'Service',
            });
          }
        } else {
          newArr[index].quantity++;
          const newDiscountAmt = getDiscountAmount(newArr[index].discount, newArr[index].quantity, newArr[index].price);

          newArr[index].discount_amount = newDiscountAmt;
        }

        state.invoiceDataObj.services = newArr;
      } else if (payload?.check === 'del') {
        var arr = [...state.AssignedServices];

        const newArr = arr?.filter(
          (item) =>
            item?.service_code !== payload.item?.service_code || item?.service_type !== payload?.item?.service_type
        );
        state.invoiceDataObj.services = newArr;
      } else if (payload?.check === 'cashEdit') {
        var arr = [...state.AssignedServices];
        const citizenVatExemption = state.invoiceDataObj?.patient_information?.citizen_vat_exemption;

        const { newArr, totalGrossAmount, totalDiscountAmount, totalBeforeVat, totalVatAmount } =
          invoiceServicesCalc(arr);

        var citizenVat = citizenVatExemption ? totalVatAmount : 0;

        var totalNetAmount = totalBeforeVat + (totalVatAmount - citizenVat);

        state.invoiceDataObj = {
          ...state.invoiceDataObj,
          services: newArr,
          gross_amount: getFixedAmount(totalGrossAmount),
          discount_amount: getFixedAmount(totalDiscountAmount),
          net_before_vat: getFixedAmount(totalBeforeVat),
          tax: getFixedAmount(totalVatAmount),
          citizen_vat_exemption: getFixedAmount(citizenVat),
          net_amount: getFixedAmount(totalNetAmount),
          receipt_amount: getFixedAmount(totalNetAmount),
        };
      } else if (payload?.check === 'insuranceEdit') {
        const arr = [...state.invoiceDataObj.services];
        var citizenVatExp = state.invoiceDataObj?.patient_information?.citizen_vat_exemption;
        var coInsuranceMax = state.invoiceDataObj?.insurance_creditor_info?.class_information?.coinsurance_maximum || 0;
        var coInsurancePatientShare =
          state.invoiceDataObj?.insurance_creditor_info?.class_information?.coinsurance_patient_share;

        var newWithVat1 = 0;
        var newWithVat2 = 0;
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

          totalInsuranceBeforeVat,
          totalInsuranceVatAmount,
          totalPatientShare,
          totalPatientVat,
          totalInsuranceReceivable,
          totalInsuranceReceivableVat,
          unapprovedTotalAmount,
          unapprovedTotalVat,
        } = invoiceInsuranceServicesCalc(arr, coInsurancePatientShare, coInsuranceMax);

        var citizenVat = citizenVatExp ? totalPatientVat + unapprovedTotalVat : 0;

        newWithVat1 = totalPatientShare + totalPatientVat;
        newWithVat2 = totalPatientShare + unapprovedTotalAmount + totalPatientVat + unapprovedTotalVat;
        netAmount = Number(newWithVat2) - Number(citizenVat);
        insurance_receivable = totalInsuranceBeforeVat - totalPatientShare;
        vaton_insurance_receivable = totalInsuranceVatAmount - totalPatientVat;
        net_insurance_receivable = insurance_receivable + vaton_insurance_receivable;

        state.invoiceDataObj = {
          ...state.invoiceDataObj,
          services: newArr,
          gross_amount: getFixedAmount(totalGrossAmount),
          discount_amount: getFixedAmount(totalDiscountAmount) || 0,
          net_before_vat: getFixedAmount(totalBeforeVat),
          tax: getFixedAmount(totalVatAmount),

          // cash_invoice_information
          citizen_vat_exemption: getFixedAmount(citizenVat),
          net_amount: getFixedAmount(netAmount),
          receipt_amount: getFixedAmount(netAmount),
          co_insurance_with_vat: newWithVat1,
          co_insurance: getFixedAmount(totalPatientShare),
          vat_on_co_insurance: getFixedAmount(totalPatientVat),
          patient_share_not_approved_services: unapprovedTotalAmount,
          vat_on_unapproved_services: unapprovedTotalVat,
          //...................

          care_points: 0,
          availabe_credit: 0,
          use_credit: 0,
          performa_invoice_information: {
            ...state.invoiceDataObj?.performa_invoice_information,
            insurance_receivable: getFixedAmount(totalInsuranceReceivable),
            vat_on_insurance_receivable: getFixedAmount(totalInsuranceReceivableVat),
            net_insurance_receivable: getFixedAmount(net_insurance_receivable),
          },
          insurance_creditor_info: {
            ...state.invoiceDataObj?.insurance_creditor_info,
            class_information: {
              ...state.invoiceDataObj?.insurance_creditor_info?.class_information,
              coinsurance_patient_share: coInsurancePatientShare || '',
              coinsurance_maximum: coInsuranceMax || '',
            },
          },
        };
      } else if (payload?.check === 'creditEdit') {
        const arr = [...state.AssignedServices];
        var citizenVatExp = state.invoiceDataObj?.patient_information?.citizen_vat_exemption;
        var net_credit_receivable = 0;
        var patientShare = state.invoiceDataObj?.insurance_creditor_info?.patient_share;
        var maxPayable = state.invoiceDataObj?.insurance_creditor_info?.maximum_payable;

        const {
          newArr,
          totalGrossAmount,
          totalDiscountAmount,
          totalBeforeVat,
          totalVatAmount,
          totalPatientShare,
          totalPatientVat,
          totalCreditReceivable,
          totalCreditReceivableVat,
        } = invoiceCreditServicesCalc(arr, patientShare, maxPayable);

        var newWithVat = totalPatientShare + totalPatientVat;
        var citizenVat = citizenVatExp ? totalPatientVat : 0;
        var citizenVatCreditCompany = citizenVatExp ? totalCreditReceivableVat : 0;
        var totalNetAmount = parseInt(newWithVat) - parseInt(citizenVat);
        var value1 = totalCreditReceivableVat - citizenVatCreditCompany;
        net_credit_receivable = totalCreditReceivable + parseFloat(value1);

        state.invoiceDataObj = {
          ...state.invoiceDataObj,
          services: newArr,
          gross_amount: getFixedAmount(totalGrossAmount),
          discount_amount: getFixedAmount(totalDiscountAmount) || 0,
          net_before_vat: getFixedAmount(totalBeforeVat),
          tax: getFixedAmount(totalVatAmount),
          coinsurance_patient_share: patientShare || '',
          coinsurance_maximum: maxPayable || '',
          //cash_invoice_information
          citizen_vat_exemption: getFixedAmount(citizenVat),
          net_amount: getFixedAmount(totalNetAmount),
          receipt_amount: getFixedAmount(totalNetAmount),
          co_insurance_with_vat: getFixedAmount(newWithVat),
          co_insurance: getFixedAmount(totalPatientShare),
          vat_on_co_insurance: getFixedAmount(totalPatientVat),
          // credit invoice info
          credit_receivable: getFixedAmount(totalCreditReceivable),
          vat_on_credit_receivable: getFixedAmount(totalCreditReceivableVat),
          vat_exemption_credit_receivable: getFixedAmount(citizenVatCreditCompany),
          net_credit_receivable: getFixedAmount(net_credit_receivable),
        };
      }
    },
  },
  extraReducers: {
    ['createinvoice/CreateSOInvoice/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.invoiceDataObj = data?.data;
      }
    },
    ['createinvoice/GetInvoiceServicesTable/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        var arr = [];
        data?.data?.map((item) => {
          arr.push({
            ...item,
            service_id: item?.id,
            dummyDiscAmt: item?.discount_amount,
            dummyDisc: item?.discount,
            // checkbox_status: true,
            package_id: item?.package_id,
          });
        });
        state.AssignedServices = arr;
      }
    },
    ['createinvoice/CreateInvoiceInOrder/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
  },
});

export const { handleCreateInvTable } = CreateInvoiceSlice.actions;

export default CreateInvoiceSlice.reducer;

// let totalGrossAmount = 0;
// let totalDiscountAmount = 0;
// let totalBeforeVat = 0;
// let totalVatAmount = 0;
// let grossAmount = 0;
// let vatAmount = 0;
// let singlePriceBeforeVat = 0;

// let discountAmount = 0;
// let grossValue = 0;
// let qtyValue = 0;
// let taxValue = 0;
// let netAmount = 0;

// newArr?.forEach((item, index) => {
//   discountAmount = getFixedAmount(item?.discount_amount) || 0;
//   grossValue = getFixedAmount(item?.price);
//   qtyValue = getFixedAmount(item?.quantity);
//   taxValue = getFixedAmount(item?.tax);

//   grossAmount = getGrossAmount(qtyValue, grossValue);

//   singlePriceBeforeVat = grossAmount - discountAmount;
//   vatAmount = (singlePriceBeforeVat / 100) * taxValue;

//   netAmount = singlePriceBeforeVat + vatAmount;

//   var indexedArr = newArr[index];

//   indexedArr.gross_amount = grossAmount;
//   indexedArr.vat_amount = vatAmount;
//   indexedArr.net_amount = netAmount;

//   totalGrossAmount += grossAmount;
//   totalDiscountAmount += Number(discountAmount);
//   totalBeforeVat += singlePriceBeforeVat;
//   totalVatAmount += vatAmount;
// });
