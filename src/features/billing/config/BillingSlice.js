import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';
import {
  getFixedAmount,
  getDiscountAmount,
  getGrossAmount,
  invoiceCreditServicesCalc,
  invoiceInsuranceServicesCalc,
  invoiceServicesCalc,
  creditNoteInsCalc,
  creditNoteCreditCalc,
  getDiscountPercent,
  calcArrColumnSum,
} from '../../../constants/helper';

const BillingSlice = createSlice({
  name: 'billing',
  initialState: {
    serviceOrderList: [],
    singlebillAppointmentList: [],
    singlebillApptLockList: [],
    singlePkgServiceList: [],
    invoicePatientList: [],
    invoiceList: [],
    invoiceSersPkgsList: [],
    invoiceViewObj: { services: [] },
    printInvoiceObj: {},
    receiptsList: [],
    searchPatientList: [],
    pendingInvoiceList: [],
    advanceReceiptsPackagesList: [],
    singleAdvanceReceiptPackage: [],
    totalAmountAfterPay: 0,
    patientBillInsurancePolicyObj: null,
    invoiceService: [],
    billingService: [],
    co_insurance_with_vat: '',
    billInvoiceInformation: {
      gross_amount: '',
      discount_amount: '',
      net_before_vat: '',
      tax: '',
      net_amount: '',
      availabe_credit: '',
      credit_applied: '',
      receipt_amount: '',
      payment_method: '',
      payment_transaction_id: '',
      split_payment_method_one: '',
      split_payment_method_two: '',
      split_payment_method_one_amount: '',
      split_payment_method_two_amount: '',
      patient_share_not_approved_services: '',
      vat_on_unapproved_services: '',
      co_insurance: '',
      vat_on_co_insurance: '',
      citizen_vat_exemption: '',
      insurance_credit_receivable: '',
      vat_on_insurance_credit_receivable: '',
      net_insurance_credit_receivable: '',
      co_insurance_by: '',
      policy_id: null,
      coInsurance: null,
      coInsuranceMax: null,
      class_id: null,
      insurance_id: null,
      credit_by_id: '',
    },
    performaInvoiceList: [],
    doctorStaffList: [],
    branchPractitionersList: [],
    PerformaInvoicesOrServicesList: [],
    PerformaInvIdsArr: [],
    singlePerformInvoice: null,
    PerformaCalcItemsList: [],
    PerformaInvoiceTotal: [],
    pendingTotal: 0,
    isLoop: 0,
    creditInvoiceList: [],
    patientCreditNotesList: [],
    printCreditNoteData: {},
    creditListToBeSave: [],
    performaCustomersList: [],
    performaCreditList: [],
    // createPerformaList: [],
    creditNotePrintObj: {},
    creditCompaniesList: [],
    singleReceiptObj: null,
    receiptCustomersList: [],
    createByList: [],
    approveByList: [],
    changeStatus: false,
    receiptStatus: false,
    performaStatus: false,
    creditNoteStatus: false,
    invActivityLogArr: [
      {
        id: 0,
        newLog: '',
      },
    ],
    logPurposeObj: {},
    pendingInvoiceCheckedLength: [],
    advanceReceiptList: [],
    singleCreditNoteObj: {},
    findPatientList: [],
  },
  reducers: {
    handleLockServices: (state, { payload }) => {
      state.singlebillApptLockList = [];
    },
    handlePerformaInvoice: (state, { payload }) => {
      if (payload.check === 'idsArr') {
        state.PerformaInvIdsArr = payload.idArr;
      } else if (payload.check === 'desc_item') {
        const newArr = [...state.PerformaCalcItemsList];
        newArr[payload.index].service_description_english = payload.newValue;
        state.PerformaCalcItemsList = newArr;
      } else if (payload.check === 'clear_table') {
        state.PerformaCalcItemsList = [];
        state.PerformaInvoiceTotal = null;
        state.PerformaInvIdsArr = [];
      }
    },
    handleInvActivityLogs: (state, { payload }) => {
      const arr = [...state.invActivityLogArr];
      if (payload.check === 'addUpdate') {
        const addOrReplace = (arr, newObj) => [...arr.filter((o) => o.id !== newObj.id), { ...newObj }];
        state.invActivityLogArr = addOrReplace(arr, payload);
      } else {
        state.invActivityLogArr = [];
      }
    },
    handleInvoiceStatus: (state, { payload }) => {
      state.changeStatus = payload;
    },
    handleInvoiceTable: (state, { payload }) => {
      var newArr = [...state.invoiceViewObj?.services];
      if (payload?.check === 'qty') {
        var indexedArr = newArr[payload.index];
        indexedArr.quantity = payload.newValue;
        var newQty = payload.newValue !== '' ? parseFloat(payload.newValue) : 0;

        if (payload.newValue !== '') {
          var newDiscountAmt = getDiscountAmount(indexedArr.discount, newQty, indexedArr.price);
          indexedArr.discount_amount = newDiscountAmt;
        } else {
          indexedArr.discount = 0;
          indexedArr.discount_amount = 0;
        }

        state.invoiceViewObj.services = newArr;
      } else if (payload?.check === 'disc') {
        newArr[payload.index].discount = payload.newValue;
        var newDiscountAmt = getDiscountAmount(payload?.newValue, payload?.item?.quantity, payload.item.price);
        newArr[payload.index].discount_amount = newDiscountAmt;

        state.invoiceViewObj.services = newArr;
      } else if (payload?.check === 'discAmt') {
        newArr[payload.index].discount_amount = payload.newValue;
        var newDiscount = getDiscountPercent(payload?.newValue, payload?.item?.quantity, payload.item?.price);
        newArr[payload.index].discount = newDiscount;

        state.invoiceViewObj.services = newArr;
      } else if (payload?.check === 'add') {
        const index = newArr.findIndex(
          (item) =>
            item?.service_code === payload?.item?.service_code && item?.service_type === payload?.item?.service_type
        );
        if (index === -1) {
          if (payload?.listType === 'Package') {
            state?.singlePkgServiceList?.map((packageItem) => {
              const index1 = newArr.findIndex(
                (item) => item?.service_code === packageItem?.service_code && item?.service_type === packageItem?.type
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
                  service_type: 'Package',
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
              service_type: 'Service',
            });
          }
        } else {
          newArr[index].quantity++;
          const newDiscountAmt = getDiscountAmount(newArr[index].discount, newArr[index].quantity, newArr[index].price);

          newArr[index].discount_amount = newDiscountAmt;
        }

        state.invoiceViewObj.services = newArr;
        state.logPurposeObj.services = newArr;
      } else if (payload?.check === 'del') {
        var arr = [...state.invoiceViewObj?.services];

        const newArr = arr?.filter(
          (item) =>
            item?.service_code !== payload.item?.service_code || item?.service_type !== payload?.item?.service_type
        );
        state.invoiceViewObj.services = newArr;
      } else if (payload?.check === 'cashEdit') {
        const arr = [...state.invoiceViewObj?.services];
        const citizenVatExemption = state.invoiceViewObj?.patient_information?.citizen_vat_exemption;

        const { newArr, totalGrossAmount, totalDiscountAmount, totalBeforeVat, totalVatAmount } =
          invoiceServicesCalc(arr);

        var citizenVat = citizenVatExemption ? totalVatAmount : 0;

        var totalNetAmount = totalBeforeVat + (totalVatAmount - citizenVat);

        state.invoiceViewObj = {
          ...state.invoiceViewObj,
          services: newArr,
          gross_amount: getFixedAmount(totalGrossAmount),
          discount_amount: totalDiscountAmount,
          net_before_vat: getFixedAmount(totalBeforeVat),
          tax: getFixedAmount(totalVatAmount),
          cash_invoice_information: {
            ...state.invoiceViewObj.cash_invoice_information,
            citizen_vat_exemption: getFixedAmount(citizenVat),
            net_amount: getFixedAmount(totalNetAmount),
            receipt_amount: getFixedAmount(totalNetAmount),
          },
        };
      } else if (payload?.check === 'insuranceEdit') {
        const arr = [...state.invoiceViewObj.services];
        const { cash_invoice_information, class_information } = state.invoiceViewObj;
        var newWithVat1 = 0;
        var newWithVat2 = 0;
        var netAmount = 0;
        var insurance_receivable = 0;
        var vaton_insurance_receivable = 0;
        var net_insurance_receivable = 0;
        // (coinsurance_maximum)=> patient coInsurance Max (means patient only give this amount and  upper than this amount go to insurance share)
        // (coinsurance_patient_share)=> means this % will give by patient on one service

        const { coinsurance_maximum, coinsurance_patient_share } = class_information;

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
        } = invoiceInsuranceServicesCalc(arr, coinsurance_patient_share, coinsurance_maximum);

        var citizenVat = cash_invoice_information?.citizen_vat_exemption ? totalPatientVat + unapprovedTotalVat : 0;

        newWithVat1 = totalPatientShare + totalPatientVat;
        newWithVat2 = totalPatientShare + unapprovedTotalAmount + totalPatientVat + unapprovedTotalVat;
        netAmount = Number(newWithVat2) - Number(citizenVat);
        insurance_receivable = totalInsuranceBeforeVat - totalPatientShare;
        vaton_insurance_receivable = totalInsuranceVatAmount - totalPatientVat;
        net_insurance_receivable = insurance_receivable + vaton_insurance_receivable;

        state.invoiceViewObj = {
          ...state.invoiceViewObj,
          services: newArr,
          gross_amount: getFixedAmount(totalGrossAmount),
          discount_amount: Math.round(totalDiscountAmount) || 0,
          net_before_vat: getFixedAmount(totalBeforeVat),
          tax: getFixedAmount(totalVatAmount),
          cash_invoice_information: {
            ...state.invoiceViewObj.cash_invoice_information,
            citizen_vat_exemption: getFixedAmount(citizenVat),
            net_amount: getFixedAmount(netAmount),
            receipt_amount: getFixedAmount(netAmount),
            co_insurance_with_vat: newWithVat1,
            co_insurance: getFixedAmount(totalPatientShare),
            vat_on_co_insurance: getFixedAmount(totalPatientVat),
            patient_share_not_approved_services: unapprovedTotalAmount,
            vat_on_unapproved_services: unapprovedTotalVat,
          },
          care_points: 0,
          availabe_credit: 0,
          use_credit: 0,
          performa_invoice_information: {
            ...state.invoiceViewObj.performa_invoice_information,
            insurance_receivable: getFixedAmount(totalInsuranceReceivable),
            vat_exemption_insurance_receivable: getFixedAmount(totalInsuranceReceivableVat),
            net_insurance_receivable: getFixedAmount(net_insurance_receivable),
          },
          class_information: {
            ...state.invoiceViewObj.class_information,
            coinsurance_patient_share: coinsurance_patient_share || '',
            coinsurance_maximum: coinsurance_maximum || '',
          },
        };
      } else if (payload?.check === 'creditEdit') {
        /* 
        AUTHOR: RIZWAN ULLAH:
        (coinsurance_maximum)=> patient coInsurance Max (means credit company only give this amount
        and  upper than this amount go to patient cash scenerio)
        (coinsurance_patient_share)=> means this % will give by patient on one service
        */
        const arr = [...state.invoiceViewObj.services];
        var citizenVatExp = parseFloat(state.invoiceViewObj?.cash_invoice_information?.citizen_vat_exemption);
        var citizenVatExpCredit = parseFloat(
          state.invoiceViewObj?.credit_invoice_information?.vat_exemption_credit_receivable
        );
        var coInsurancePatientShare = parseFloat(state.invoiceViewObj?.coinsurance_patient_share) || 0;
        var coInsuranceMax = parseFloat(state.invoiceViewObj?.coinsurance_max) || 0;
        var net_credit_receivable = 0;

        // console.log({ citizenVatExp, coInsurancePatientShare, coInsuranceMax });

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
        } = invoiceCreditServicesCalc(arr, coInsurancePatientShare, coInsuranceMax);

        var newWithVat = totalPatientShare + totalPatientVat;
        var citizenVat = citizenVatExp > 0 || citizenVatExpCredit > 0 ? totalPatientVat : 0;
        var citizenVatCreditCompany = citizenVatExp > 0 || citizenVatExpCredit > 0 ? totalCreditReceivableVat : 0;
        var totalNetAmount = parseFloat(newWithVat) - parseFloat(citizenVat);
        var value1 = totalCreditReceivableVat - citizenVatCreditCompany;
        net_credit_receivable = parseFloat(totalCreditReceivable) + parseFloat(value1);
        console.log({
          newArr,
          citizenVatExp,
          totalGrossAmount,
          totalDiscountAmount,
          totalBeforeVat,
          totalVatAmount,
          totalPatientShare,
          totalPatientVat,
          totalCreditReceivable,
          totalCreditReceivableVat,
          newWithVat,
          citizenVat,
          citizenVatCreditCompany,
          totalNetAmount,
          value1,
          net_credit_receivable,
        });

        state.invoiceViewObj = {
          ...state.invoiceViewObj,
          services: newArr,
          gross_amount: getFixedAmount(totalGrossAmount),
          discount_amount: getFixedAmount(totalDiscountAmount) || 0,
          net_before_vat: getFixedAmount(totalBeforeVat),
          tax: getFixedAmount(totalVatAmount),
          coinsurance_patient_share: coInsurancePatientShare || '',
          coinsurance_maximum: coInsuranceMax || '',
          cash_invoice_information: {
            ...state.invoiceViewObj?.cash_invoice_information,
            citizen_vat_exemption: getFixedAmount(citizenVat),
            net_amount: getFixedAmount(totalNetAmount),
            receipt_amount: getFixedAmount(totalNetAmount),
            co_insurance_with_vat: getFixedAmount(newWithVat),
            co_insurance: getFixedAmount(totalPatientShare),
            vat_on_co_insurance: getFixedAmount(totalPatientVat),
          },
          credit_invoice_information: {
            ...state.invoiceViewObj?.credit_invoice_information,
            credit_receivable: getFixedAmount(totalCreditReceivable),
            vat_on_credit_receivable: getFixedAmount(totalCreditReceivableVat),
            vat_exemption_credit_receivable: getFixedAmount(citizenVatCreditCompany),
            net_credit_receivable: getFixedAmount(net_credit_receivable),
          },
        };
      }
    },
    handleNoteInvoiceList: (state, { payload }) => {
      if (payload?.check === 'checkbox') {
        var newArr = [...state.printCreditNoteData.services];
        newArr[payload.index].checkbox_status = payload.newValue;
        state.printCreditNoteData.services = newArr;
      } else if (payload?.check === 'checkboxall') {
        var newArr = [...state.printCreditNoteData.services];
        newArr?.forEach((item) => {
          item.checkbox_status = payload.newValue;
        });
        state.printCreditNoteData.services = newArr;
      } else if (payload?.check === 'creditQty') {
        var newArr = [...state.printCreditNoteData.services];
        newArr[payload.index].refund_qty = payload.newValue;
        state.printCreditNoteData.services = newArr;
      } else {
        state.creditInvoiceList = [];
        state.printCreditNoteData = [];
        state.creditListToBeSave = [];
      }
    },
    handleCreditNoteCalc: (state, { payload }) => {
      if (payload.check === 'cash_total') {
        var arr = [...state.printCreditNoteData.services];
        var citizenMain = state.printCreditNoteData?.cash_invoice_information?.citizen_vat_exemption;
        var totalGrossAmount = 0;
        var totalDiscountAmount = 0;
        var totalBeforeVat = 0;
        var totalVatAmount = 0;
        var citizenVat = 0;
        var totalNetAmount = 0;

        arr?.forEach((item) => {
          if (item?.checkbox_status) {
            var refundQty = item?.refund_qty;
            var grossAmt = getGrossAmount(refundQty, Number(item?.unit_price));
            var discAmt = getDiscountAmount(item?.discount, refundQty, Number(item?.unit_price));
            var singlePriceBeforeVat = grossAmt - discAmt;
            var vat_amount = (singlePriceBeforeVat / 100) * Number(item?.vat);
            var netAmount = singlePriceBeforeVat;

            item.gross_amount = grossAmt;
            item.discount_amount = discAmt;
            item.vat_amount = vat_amount;
            item.net_amount = netAmount;
            item.net_before_vat = singlePriceBeforeVat;
            item.deductible_co_insurance_amount = singlePriceBeforeVat;

            totalGrossAmount = totalGrossAmount + grossAmt;
            totalDiscountAmount = totalDiscountAmount + discAmt;
            totalBeforeVat = totalBeforeVat + singlePriceBeforeVat;
            totalVatAmount = totalVatAmount + vat_amount;

            citizenVat = citizenMain > 0 ? totalVatAmount : 0;
            totalNetAmount = totalBeforeVat + (totalVatAmount - citizenVat);
          }
        });

        state.printCreditNoteData = {
          ...state.printCreditNoteData,
          services: arr,
          gross_amount: totalGrossAmount,
          discount_amount: totalDiscountAmount,
          net_amount: totalNetAmount,
          vat: totalVatAmount,
          net_before_vat: totalBeforeVat,
          citizen_vat_exemption: citizenVat,
        };
      } else if (payload.check === 'insurance_total') {
        state.co_insurance_with_vat = 0;
        var arr = [...state.printCreditNoteData.services];
        var newWithVat1 = 0;
        var newWithVat2 = 0;
        var netAmount = 0;
        var insurance_receivable = 0;
        var vaton_insurance_receivable = 0;
        var net_insurance_receivable = 0;
        var citizenMain = payload?.id
          ? state.printCreditNoteData?.invoice_calculation?.citizen_vat_exemption
          : state.printCreditNoteData?.cash_invoice_information?.citizen_vat_exemption;
        var coinsuranceMaximum =
          Number(
            payload?.id
              ? state.printCreditNoteData?.invoice_calculation?.co_insurance
              : state.printCreditNoteData?.cash_invoice_information?.co_insurance
          ) || 0;
        const coinsurancePatientShare = Number(state.printCreditNoteData?.coinsurance_patient_share) || 0;

        var unCheckedGross = 0;
        var unCheckedDiscAmt = 0;
        var refundQty = 0;
        arr?.map((item) => {
          if (item?.checkbox_status) refundQty = item?.mainQty - item?.refund_qty;
          else refundQty = item?.mainQty;

          var grossAmount = getGrossAmount(refundQty, Number(item?.unit_price));
          var discountAmount = getDiscountAmount(item?.discount, refundQty, Number(item?.unit_price));
          unCheckedGross += grossAmount;
          unCheckedDiscAmt += discountAmount;
        });
        var singlePriceBeforeVat = unCheckedGross - unCheckedDiscAmt;
        var patientShare = (singlePriceBeforeVat * coinsurancePatientShare) / 100;
        coinsuranceMaximum = patientShare > coinsuranceMaximum ? 0 : coinsuranceMaximum - patientShare;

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
          totalCitizenVat,
        } = creditNoteInsCalc(arr, coinsuranceMaximum, coinsurancePatientShare, citizenMain);

        newWithVat1 = totalPatientShare + totalPatientVat;
        newWithVat2 = totalPatientShare + unapprovedTotalAmount + totalPatientVat + unapprovedTotalVat;
        netAmount = Number(newWithVat2) - Number(totalCitizenVat);
        insurance_receivable = totalInsuranceBeforeVat - totalPatientShare;
        vaton_insurance_receivable = totalInsuranceVatAmount - totalPatientVat;
        net_insurance_receivable = totalInsuranceReceivable + totalInsuranceReceivableVat;
        // for display on frontend
        state.co_insurance_with_vat = getFixedAmount(newWithVat1);

        state.printCreditNoteData = {
          ...state.printCreditNoteData,
          services: newArr,
          gross_amount: totalGrossAmount,
          discount_amount: totalDiscountAmount,
          net_before_vat: totalBeforeVat,
          vat: totalVatAmount,
          citizen_vat_exemption: totalCitizenVat,
          net_amount: netAmount,
          care_points: 0,
          availabe_credit: 0,
          use_credit: 0,
          receipt_amount: netAmount,
          co_insurance: totalPatientShare,
          vat_on_co_insurance: totalPatientVat,
          insurance_credit_receivable: totalInsuranceReceivable,
          vat_on_insurance_credit_receivable: totalInsuranceReceivableVat,
          net_insurance_credit_receivable: net_insurance_receivable,
          patient_share_not_approved_services: unapprovedTotalAmount,
          vat_on_unapproved_services: unapprovedTotalVat,
        };
      } else if (payload.check === 'credit_total') {
        state.co_insurance_with_vat = 0;
        var arr = [...state.printCreditNoteData.services];
        var citizenMain = payload?.id
          ? state.printCreditNoteData?.credit_invoice_calculation?.vat_exemption_credit_receivable
          : state.printCreditNoteData?.cash_invoice_information?.citizen_vat_exemption;
        var coinsuranceMaximum =
          Number(
            payload?.id
              ? state.printCreditNoteData?.credit_invoice_calculation?.net_credit_receivable
              : state.printCreditNoteData?.credit_invoice_information?.credit_receivable
          ) || 0;
        var coinsurancePatientShare = Number(state.printCreditNoteData?.coinsurance_patient_share) || 0;

        var unCheckedGross = 0;
        var unCheckedDiscAmt = 0;
        var refundQty = 0;
        arr?.map((item) => {
          if (item?.checkbox_status) refundQty = item?.mainQty - item?.refund_qty;
          else refundQty = item?.mainQty;

          var grossAmount = getGrossAmount(refundQty, Number(item?.unit_price));
          var discountAmount = getDiscountAmount(item?.discount, refundQty, Number(item?.unit_price));
          unCheckedGross += grossAmount;
          unCheckedDiscAmt += discountAmount;
        });
        var singlePriceBeforeVat = unCheckedGross - unCheckedDiscAmt;
        var patientShare = (singlePriceBeforeVat * coinsurancePatientShare) / 100;
        var valueAfterShare = singlePriceBeforeVat - patientShare;
        coinsuranceMaximum = valueAfterShare > coinsuranceMaximum ? 0 : coinsuranceMaximum - valueAfterShare;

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
          totalCitizenVat,
          totalCitizenVatCreditCompany,
        } = creditNoteCreditCalc(arr, coinsuranceMaximum, coinsurancePatientShare, citizenMain);

        var newWithVat = totalPatientShare + totalPatientVat;
        var totalNetAmount = newWithVat - totalCitizenVat;
        var value1 = totalCreditReceivableVat - totalCitizenVatCreditCompany;
        var net_credit_receivable = totalCreditReceivable + value1;

        // for display on frontend
        state.co_insurance_with_vat = newWithVat;

        state.printCreditNoteData = {
          ...state.printCreditNoteData,
          services: newArr,
          gross_amount: totalGrossAmount,
          discount_amount: totalDiscountAmount,
          net_before_vat: totalBeforeVat,
          vat: totalVatAmount,
          citizen_vat_exemption: totalCitizenVat,
          net_amount: totalNetAmount,
          care_points: 0,
          availabe_credit: 0,
          use_credit: 0,
          receipt_amount: totalNetAmount,
          co_insurance: totalPatientShare,
          vat_on_co_insurance: totalPatientVat,
          insurance_credit_receivable: totalCreditReceivable,
          vat_on_insurance_credit_receivable: totalCreditReceivableVat,
          citizen_vat_exemption_insurance_credit_receivable: totalCitizenVatCreditCompany,
          net_insurance_credit_receivable: net_credit_receivable,
        };
      }
    },
    handleAllCheckBox: (state, { payload }) => {
      var arr = [...state.pendingInvoiceList];
      arr?.map((item) => {
        item.checkbox_status = payload.value;
      });
      state.pendingInvoiceList = arr;
    },
    handleReceiptStatus: (state, { payload }) => {
      state.receiptStatus = payload;
    },
    handlePerformaStatus: (state, { payload }) => {
      state.performaStatus = payload;
    },
    handleCreditNoteStatus: (state, { payload }) => {
      state.creditNoteStatus = payload;
    },
    handleNewReceipt: (state, _) => {
      state.advanceReceiptList = [];
      state.searchPatientList = [];
      state.singleReceiptObj = null;
      state.invActivityLogArr = [
        {
          id: 0,
          newLog: '',
        },
      ];
    },
    handleAdvanceReceiptList: (state, { payload }) => {
      var newArr = [...state.advanceReceiptList];
      if (payload?.check === 'add_receipt_list') {
        if (payload.listType === 'Service') {
          const index = newArr.findIndex((item) => item?.service_code === payload?.item?.service_code);
          if (index === -1) newArr.push(payload?.item);
        } else {
          const index = newArr.findIndex((item) => item?.package_code === payload?.item?.package_code);
          if (index === -1) newArr.push(payload?.item);
        }
        state.advanceReceiptList = newArr;
      } else if (payload?.check === 'empty') {
        state.advanceReceiptList = [];
      } else if (payload?.check === 'remove') {
        const arr = [...state.advanceReceiptList];
        if (payload.listType === 'Service') {
          state.advanceReceiptList = arr.filter((item) => item?.service_code !== payload?.item?.service_code);
        } else {
          state.advanceReceiptList = arr.filter((item) => item?.package_code !== payload?.item?.package_code);
        }
      }
    },
    handleReceiptCalculations: (state, { payload }) => {
      var arr = [...state.pendingInvoiceList];
      if (payload.check === 'checked') {
        arr[payload.index].checkbox_status = payload.value;
        state.pendingInvoiceList = arr;
      } else if (payload.check === 'tablePaidAmt') {
        arr[payload?.index].total_paid_amount = payload.value;
        state.pendingInvoiceList = arr;
      } else if (payload.check === 'checkedLength') {
        var arr1 = [];
        arr.map((item) => {
          if (item?.checkbox_status) {
            arr1.push(1);
          }
        });
        state.pendingInvoiceCheckedLength = arr1;
      } else if (payload.check === 'pending') {
        var total = 0;
        arr.map((item) => {
          if (item.checkbox_status === true) {
            total = total + item?.pending_amount;
          }
        });
        state.pendingTotal = getFixedAmount(total);
      } else if (payload.check === 'paidamount') {
        state.isLoop = 0;
        var advanceAmt = parseFloat(payload.creditAmount);
        var paidAmt = parseFloat(payload.paidAmount);
        // console.log({ paidAmt, advanceAmt });

        arr.map((item, index) => {
          if (item.checkbox_status) {
            var pendingAmt = parseFloat(item?.pending_amount);

            arr[index].advance_amount = 0;
            arr[index].paid_amount = 0;
            var advanceTotal = 0;
            var paidTotal = 0;

            if (advanceAmt >= pendingAmt) {
              advanceTotal += pendingAmt;
              advanceAmt = advanceAmt - pendingAmt;
              // console.log(1);
            } else if (advanceAmt > 0 && pendingAmt >= advanceAmt) {
              var balance = pendingAmt - advanceAmt;
              advanceTotal += advanceAmt;
              advanceAmt = 0;
              // console.log(2);
              if (paidAmt > 0 && paidAmt <= balance) {
                paidTotal += paidAmt;
                paidAmt = 0;
                // console.log(3);
              } else if (paidAmt > balance) {
                paidTotal += balance;
                paidAmt = paidAmt - balance;
                // console.log(4);
              } else {
                paidTotal += 0;
                // console.log(5);
              }
            } else if (pendingAmt >= paidAmt) {
              paidTotal += paidAmt;
              paidAmt = 0;
              // console.log({ loop: 6, pendingAmt, paidAmt });
            } else {
              paidTotal += pendingAmt;
              paidAmt = paidAmt - pendingAmt;
              // console.log((Math.round((paidAmt - pendingAmt) * 10 * 2) / 10) * 2);
              // console.log({ loop: 7, pendingAmt, paidAmt });
              //  (Math.round((paidAmt - pendingAmt) * 10 * 2) / 10) * 2;
            }
            arr[index].advance_amount = advanceTotal;
            arr[index].paid_amount = paidTotal;
            arr[index].total_paid_amount = paidTotal + advanceTotal;
            state.isLoop += paidTotal + advanceTotal;
          } else {
            arr[index].paid_amount = 0;
            arr[index].advance_amount = 0;
            arr[index].total_paid_amount = 0;
          }
        });
        state.pendingInvoiceList = arr;
      } else if (payload.check === 'emptyTable') {
        state.pendingInvoiceList = [];
        state.singleReceiptObj = {};
      }
    },
  },
  extraReducers: {
    ['billing/GetServiceOrders/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.serviceOrderList = data;
      }
    },
    ['billing/GetSingleBillingAppointment/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        var newArr = [];
        state.singlebillApptLockList = data?.data?.lock_services;
        if (data?.data?.draft_services?.length > 0) {
          data?.data?.draft_services?.map((item) => {
            newArr.push({
              ...item,
              dummyDisc: item?.discount,
              dummyDiscAmt: item?.discount_amount,
            });
          });
          state.singlebillAppointmentList = newArr;
        } else {
          state.singlebillAppointmentList = data?.data;
        }
      }
    },
    ['billing/SinglePackageData/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singlePkgServiceList = data?.data;
      }
    },
    ['billing/DeleteServiceOrder/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['billing/CreateInvoiceInOrder/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['billing/GetSearchInvoicePatient/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.invoicePatientList = data?.data;
      }
    },
    ['billing/GetInvoices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.invoiceList = data;
      }
    },
    ['billing/GetNewInvoices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.invoiceList = data;
      }
    },
    ['billing/GetInvoiceServicesList/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.invoiceSersPkgsList = data;
      }
    },
    ['billing/ApproveInvoice/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['billing/CreateSOInvoice/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        var arr = [];
        data?.data?.services?.map((item) => {
          arr.push({
            ...item,
            newId: item?.id,
            selectType: 'old',
            service_id: item?.id,
            package_id: item?.package_id,
            dummyDiscAmt: item?.discount_amount,
            dummyDisc: item?.discount,
            price: item?.unit_price,
            gross_amount: item?.gross_amt,
            tax: item?.vat,
            checkbox_status: true,
            approval_qty: item?.approved_qty,
            approval_unit_price: item?.approved_unit_price,
            approval_gross_price: item?.approved_gross_price,
          });
        });

        state.invoiceViewObj = {
          ...data?.data,
          services: arr,
        };
        state.logPurposeObj = data?.data;
      }
    },
    ['billing/EditInvoiceInDraft/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['billing/SingleInvoiceView/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        var arr = [];
        data?.data?.services?.map((item) => {
          arr.push({
            ...item,
            newId: item?.id,
            selectType: 'old',
            service_id: item?.id,
            package_id: item?.package_id,
            dummyDiscAmt: item?.discount_amount,
            dummyDisc: item?.discount,
            price: item?.unit_price,
            gross_amount: item?.gross_amt,
            tax: item?.vat,
            // checkbox_status: true,
            approval_qty: item?.approved_qty,
            approval_unit_price: item?.approved_unit_price,
            approval_gross_price: item?.approved_gross_price,
          });
        });

        state.invoiceViewObj = {
          ...data?.data,
          services: arr,
        };
        state.logPurposeObj = data?.data;
      }
    },
    ['billing/DraftPDF/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        // state.DraftPrint = data?.data;
      }
    },
    ['billing/GenerateInvoicePdf/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.printInvoiceObj = data?.data;
        state.invoiceViewObj = data?.data;
      }
    },
    ['billing/GetReceipts/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.receiptsList = data;
      }
    },
    ['billing/DeleteReceipt/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['billing/CreateReceiptFromInvoice/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleReceiptObj = data?.data;
        state.pendingInvoiceList = data?.data?.receipt_invoice;
        state.searchPatientList = [data?.data?.patient_information];
      }
    },
    ['billing/CreateDraftReceipt/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['billing/GetSearchPatients/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.searchPatientList = data?.data;
      }
    },
    ['billing/PendingInvoiceBills/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.pendingInvoiceList = data?.data;
      }
    },
    ['billing/BUStaff/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.pendingInvoiceList = data?.data;
      }
    },
    ['billing/AdvanceReceiptsPackages/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.advanceReceiptsPackagesList = data?.data;
      }
    },
    ['billing/AdvanceReceiptSinglePackage/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleAdvanceReceiptPackage = data?.data;
      }
    },
    ['billing/PatientBillInsurance/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.patientBillInsurancePolicyObj = data?.data;
      }
    },
    ['billing/GetPerformaInvoices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.performaInvoiceList = data;
      }
    },
    ['billing/GetDoctorStaff/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.doctorStaffList = data;
      }
    },
    ['billing/GetBranchPractitioners/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.branchPractitionersList = data?.data;
      }
    },
    ['billing/GetPerformaInvoicesOrServices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.PerformaInvoicesOrServicesList = data?.data;
      }
    },
    ['billing/CreatePerformaTaxInvoice/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['billing/PerformaCalcApi/fulfilled']: (
      state,
      {
        payload: {
          data: { data },
          status,
        },
      }
    ) => {
      if (status === 200) {
        state.PerformaCalcItemsList = data?.invoice_service;
        state.PerformaInvoiceTotal = {
          gross_amount: data?.gross_amount,
          discount_amount: data?.discount_amount,
          net_before_vat: data?.net_before_vat,
          tax: data?.tax,
          net_amount: data?.net_amount,
          co_insurance: data?.co_insurance,
          vat_on_co_insurance: data?.vat_on_co_insurance,
          citizen_vat_exemption: data?.citizen_vat_exemption,
          insurance_credit_receivable: data?.insurance_credit_receivable,
          vat_on_insurance_credit_receivable: data?.vat_on_insurance_credit_receivable,
          vat_exemption_insurance_credit_receivable: data?.vat_exemption_insurance_credit_receivable,
          net_insurance_credit_receivable: data?.net_insurance_credit_receivable,
        };
      }
    },
    ['billing/ViewPerformaTaxInvoice/fulfilled']: (
      state,
      {
        payload: {
          data: { data },
          status,
        },
      }
    ) => {
      if (status === 200) {
        state.singlePerformInvoice = data;
        state.PerformaInvIdsArr = data?.invoice_ids;
        state.PerformaCalcItemsList = data?.services;
        var newPerformaObj = null;
        if (data?.performa_invoice_information) {
          newPerformaObj = {
            gross_amount: data?.gross_amount,
            discount_amount: data?.discount_amount,
            net_before_vat: data?.net_before_vat,
            tax: data?.tax,
            net_amount: data?.performa_invoice_information?.net_amount,
            co_insurance: data?.performa_invoice_information?.co_insurance,
            vat_on_co_insurance: data?.performa_invoice_information?.vat_on_co_insurance,
            citizen_vat_exemption: data?.performa_invoice_information?.citizen_vat_exemption,
            insurance_credit_receivable: data?.performa_invoice_information?.insurance_receivable,
            vat_on_insurance_credit_receivable: data?.performa_invoice_information?.vat_on_insurance_receivable,
            vat_exemption_insurance_credit_receivable:
              data?.performa_invoice_information?.vat_exemption_insurance_receivable,
            net_insurance_credit_receivable: data?.performa_invoice_information?.net_insurance_receivable,
          };
        } else {
          newPerformaObj = {
            gross_amount: data?.gross_amount,
            discount_amount: data?.discount_amount,
            net_before_vat: data?.net_before_vat,
            tax: data?.tax,
            net_amount: data?.credit_invoice_information?.net_amount,
            co_insurance: data?.credit_invoice_information?.co_insurance,
            vat_on_co_insurance: data?.credit_invoice_information?.vat_on_co_insurance,
            citizen_vat_exemption: data?.credit_invoice_information?.citizen_vat_exemption,
            insurance_credit_receivable: data?.credit_invoice_information?.credit_receivable,
            vat_on_insurance_credit_receivable: data?.credit_invoice_information?.vat_on_credit_receivable,
            vat_exemption_insurance_credit_receivable:
              data?.credit_invoice_information?.vat_exemption_credit_receivable,
            net_insurance_credit_receivable: data?.credit_invoice_information?.net_credit_receivable,
          };
        }
        state.PerformaInvoiceTotal = newPerformaObj;
      }
    },
    ['billing/PatientCreditNoteInvoices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.creditInvoiceList = data?.data;
      }
    },
    ['billing/PatientCreditNotes/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.patientCreditNotesList = data;
      }
    },
    ['billing/CreditNoteFromInvoice/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        // state.patientCreditNotesList = data;
        var newArr = [];
        state.co_insurance_with_vat = 0;
        data?.data?.invoice_info?.services?.map((item) => {
          newArr.push({
            ...item,
            mainQty: item?.refund_qty,
            gross_amount: item?.gross_amt,
            net_before_vat: item?.before_vat_amt,
          });
        });
        state.printCreditNoteData = {
          ...data?.data?.invoice_info,
          services: newArr,
          gross_amount: 0,
          discount_amount: 0,
          net_before_vat: 0,
          deductible_co_insurance_amount: 0,
          vat: 0,
          citizen_vat_exemption: 0,
          net_amount: 0,
          care_points: 0,
          availabe_credit: 0,
          use_credit: 0,
          co_insurance: 0,
          vat_on_co_insurance: 0,
          insurance_credit_receivable: 0,
          vat_on_insurance_credit_receivable: 0,
          net_insurance_credit_receivable: 0,
          patient_share_not_approved_services: 0,
          vat_on_unapproved_services: 0,
          pending_amount: data?.data?.cash_invoice_information?.pending_amount,
          citizen_vat_exemption_insurance_credit_receivable: 0,
        };
      }
    },
    ['billing/CreditNoteInvoices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        var newArr = [];
        state.co_insurance_with_vat = 0;
        data?.data?.services?.map((item) => {
          newArr.push({
            ...item,
            mainQty: item?.refund_qty,
            gross_amount: item?.gross_amt,
            net_before_vat: item?.before_vat_amt,
          });
        });
        state.printCreditNoteData = {
          ...data?.data,
          services: newArr,
          gross_amount: 0,
          discount_amount: 0,
          net_before_vat: 0,
          deductible_co_insurance_amount: 0,
          vat: 0,
          citizen_vat_exemption: 0,
          net_amount: 0,
          care_points: 0,
          availabe_credit: 0,
          use_credit: 0,
          co_insurance: 0,
          vat_on_co_insurance: 0,
          insurance_credit_receivable: 0,
          vat_on_insurance_credit_receivable: 0,
          net_insurance_credit_receivable: 0,
          patient_share_not_approved_services: 0,
          vat_on_unapproved_services: 0,
          pending_amount: data?.data?.cash_invoice_information?.pending_amount,
          citizen_vat_exemption_insurance_credit_receivable: 0,
        };
      }
    },
    ['billing/CreateCreditNote/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['billing/ApproveCreditNote/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['billing/EditCreditNote/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['billing/SingleCreditNote/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        var newArr = [];

        data?.data?.services?.map((item) => {
          newArr.push(
            item?.credit_services
              ? {
                  ...item,
                  mainQty: item?.refund_qty,
                  refund_qty: item?.credit_services?.quantity,
                  gross_amount: item?.credit_services?.gross_amt,
                  discount_amount: item?.credit_services?.discount_amount,
                  vat_amount: item?.credit_services?.vat_amount,
                  net_amount: item?.credit_services?.net_amount,
                  net_before_vat: item?.credit_services?.before_vat_amt,
                  deductible_co_insurance_amount: item?.credit_services?.deductible_co_insurance_amount,
                }
              : {
                  ...item,
                  gross_amount: item?.gross_amt,
                  net_before_vat: item?.before_vat_amt,
                }
          );
        });
        state.co_insurance_with_vat = data?.data?.cash_invoice_information?.co_insurance_with_vat;

        if (data?.data?.credit_invoice_information) {
          state.printCreditNoteData = {
            ...data?.data,
            services: newArr,
            vat: data?.data?.tax,
            citizen_vat_exemption: data?.data?.cash_invoice_information?.citizen_vat_exemption,
            net_amount: data?.data?.cash_invoice_information?.net_amount,
            pending_amount: data?.data?.cash_invoice_information?.pending_amount,
            receipt_amount: data?.data?.cash_invoice_information?.receipt_amount,
            coinsurance_patient_share: data?.data?.invoice_information?.coinsurance_patient_share,
            coinsurance_max: data?.data?.invoice_information?.coinsurance_max,
            // ins and credit
            insurance_credit_receivable: data?.data?.credit_invoice_information?.credit_receivable,
            vat_on_insurance_credit_receivable: data?.data?.credit_invoice_information?.vat_on_credit_receivable,
            citizen_vat_exemption_insurance_credit_receivable:
              data?.data?.credit_invoice_information?.vat_exemption_credit_receivable,
            net_insurance_credit_receivable: data?.data?.credit_invoice_information?.net_credit_receivable,
          };
        } else {
          state.printCreditNoteData = {
            ...data?.data,
            services: newArr,
            vat: data?.data?.tax,
            citizen_vat_exemption: data?.data?.cash_invoice_information?.citizen_vat_exemption,
            net_amount: data?.data?.cash_invoice_information?.net_amount,
            pending_amount: data?.data?.cash_invoice_information?.pending_amount,
            receipt_amount: data?.data?.cash_invoice_information?.receipt_amount,
            coinsurance_patient_share: data?.data?.invoice_information?.coinsurance_patient_share,
            coinsurance_max: data?.data?.invoice_information?.coinsurance_max,
            // ins and credit
            insurance_credit_receivable: data?.data?.performa_invoice_information?.insurance_receivable,
            vat_on_insurance_credit_receivable: data?.data?.performa_invoice_information?.vat_on_insurance_receivable,
            citizen_vat_exemption_insurance_credit_receivable:
              data?.data?.performa_invoice_information?.vat_exemption_insurance_receivable,
            net_insurance_credit_receivable: data?.data?.performa_invoice_information?.net_insurance_receivable,
            patient_share_not_approved_services:
              data?.data?.cash_invoice_information?.patient_share_not_approved_services,
            vat_on_unapproved_services: data?.data?.cash_invoice_information?.vat_on_unapproved_services,
          };
        }

        state.creditListToBeSave = newArr;
      }
    },
    ['billing/PerformaCustomers/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.performaCustomersList = data?.data;
      }
    },
    ['billing/creditCompaniesInPerforma/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.performaCreditList = data?.data;
      }
    },
    ['billing/GetCreatePerformaTable/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        // state.createPerformaList = data?.data;
      }
    },
    ['billing/AddPerformaInvoice/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['billing/PrintCreditNote/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.creditNotePrintObj = data?.data;
      }
    },
    ['billing/DeleteCreditNote/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['billing/InvoicePayByCredit/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['billing/GetPaidByCreditCompany/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.creditCompaniesList = data?.data;
      }
    },
    ['billing/SingleReceipt/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleReceiptObj = data?.data;
        state.pendingInvoiceList = data?.data?.receipt_invoice;
        state.searchPatientList = [data?.data?.patient_information];
        var modArr = [];
        data?.data?.advance_service?.map((item) => {
          if (item?.service_information) {
            modArr.push({
              mainId: item?.id,
              id: item?.service_id,
              service_code: item?.service_information?.service_code,
              service_description_english: item?.service_information?.service_description_english,
              net_amount: item?.service_information?.net_amount,
            });
          } else {
            modArr.push({
              mainId: item?.id,
              id: item?.package_id,
              package_code: item?.package_information?.package_code,
              package_description_english: item?.package_information?.package_description_english,
              price: item?.package_information?.price,
            });
          }
        });
        state.advanceReceiptList = modArr;
      }
    },
    ['billing/ReceiptDraft/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['billing/ReceiptApprove/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['billing/PrintReceipt/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleReceiptObj = data?.data;
        // state.singleReceiptData = data?.data;
      }
    },
    ['billing/DraftInvoiceDelete/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['billing/FindPatient/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.findPatientList = data?.data;
      }
    },
    ['billing/ReceiptCustomers/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.receiptCustomersList = data?.data;
      }
    },
    ['billing/GetCreateBy/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.createByList = data?.data;
      }
    },
    ['billing/GetApprovedBy/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.approveByList = data?.data;
      }
    },
  },
});

export const {
  handleLockServices,
  handlePerformaInvoice,
  handleInvActivityLogs,
  handleInvoiceStatus,
  handleAllCheckBox,
  handleReceiptStatus,
  handlePerformaStatus,
  handleCreditNoteStatus,
  handleNewReceipt,
  handleAdvanceReceiptList,
  handleReceiptCalculations,
  handleBillInvoiceCalc,
  handleCreditNoteCalc,
  handleNoteInvoiceList,
  handleInvoiceTable,
} = BillingSlice.actions;

export default BillingSlice.reducer;
