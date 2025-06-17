import { createSlice, current } from '@reduxjs/toolkit';
import { fNumber } from 'src/utils/formatNumber';
import { PkgAssignmentStatus } from '../components/package-report/package-assignment/PackageAssignmentTable';
import { getFixedAmount, getToday } from 'src/constants/helper';

// ---------------------------------------------------

const handlePayModesValues = (row) => {
  var methodArr = [];
  var transIdArr = [];
  row?.service_order_receipts?.map((i) => {
    i?.payment_method?.map((p) => {
      methodArr.push(p?.payment_method);
      transIdArr.push(p?.payment_transaction_id);
    });
  });
  return {
    methodString: methodArr.toString() || '',
    transIDString: transIdArr.toString() || '',
  };
};

export const handlePkgRptData = (data) => {
  let newFormatedArr = [];
  data?.map((row) => {
    let srvCodeArr = [],
      srvDescArr = [],
      pkgCodeArr = [],
      pkgOtherCodeArr = [],
      pkgDescArr = [],
      tax = 0,
      taxE = 0,
      discountAmount = 0,
      grossAmount = 0,
      receiptTotal = 0,
      availed_sess = 0,
      availed_amt = 0,
      availed_amt_without_tax = 0,
      pkgPriceWithoutTax = 0,
      receiptPlusPaidTotal = 0,
      balance_amt = 0,
      availed_with_inv_qty = 0,
      patient_balance = 0,
      balance_amt_without_tax = 0,
      pending_total = 0,
      invQtyTotal = 0;
    row?.services?.map((i) => {
      if (i?.type === 'Service') {
        srvCodeArr.push(`SER - ${i?.code}`);
        srvDescArr.push(i?.english_description);
        tax += parseFloat(i?.vat);
        taxE += parseFloat(i?.vat_exemption);
        grossAmount += parseFloat(i?.gross_amount);
        discountAmount += parseFloat(i?.discount_amount);

        // availed amt calc
        // var singlePrice = parseFloat(i?.net_amount) / parseFloat(i?.quantity);
        availed_sess = parseFloat(i?.consume_quantity || 0) - parseFloat(i?.credit_note_qty || 0);
        var oneQtydiscAmt = (parseFloat(i?.discount_amount) / parseFloat(i?.quantity)) * availed_sess;
        if (availed_sess > 0) {
          availed_amt += availed_sess * i?.price - oneQtydiscAmt;
          availed_amt_without_tax += availed_amt;
          var singleVat = (parseFloat(i?.vat) / parseFloat(i?.quantity)) * availed_sess;
          availed_amt = taxE > 0 ? availed_amt : availed_amt + singleVat;
        }

        // with tax calc
        // var price = parseFloat(i?.gross_amount) / parseFloat(i?.quantity) - parseFloat(i?.discount_amount);
        var discAmt = (i?.price * i?.discount) / 100;
        var calcPrice = i?.price - discAmt;
        var invQty = parseFloat(i?.inv_quantity || 0) - parseFloat(i?.credit_note_qty || 0);
        availed_with_inv_qty += invQty * calcPrice;
        var singleVat = (parseFloat(i?.vat) / parseFloat(i?.quantity)) * invQty;
        availed_with_inv_qty = taxE > 0 ? availed_with_inv_qty : availed_with_inv_qty + singleVat;
        invQtyTotal += parseFloat(i?.inv_quantity || 0);
        // total receipt amt
        // i?.invoice_amount?.map((invItem) => {
        //   receiptTotal += invItem?.receipt_amount;
        // });
      } else {
        pkgCodeArr.push(`PKG - ${i?.code}`);
        pkgOtherCodeArr.push(`${i?.nphies_code}`);
        pkgDescArr.push(i?.english_description);
        if (i?.services?.length > 0) {
          i?.services?.map((j) => {
            srvCodeArr.push(`SER - ${j?.code}`); // all service codes
            srvDescArr.push(j?.english_description); // all service descriptions
            tax += parseFloat(j?.vat); // tax or vat total
            taxE += parseFloat(j?.vat_exemption); // vat exemption total
            grossAmount += parseFloat(j?.gross_amount); // gross total
            discountAmount += parseFloat(j?.discount_amount); // disc total

            // availed amt calc
            // var singlePrice = parseFloat(j?.net_amount) / parseFloat(j?.quantity);

            availed_sess = parseFloat(j?.consume_quantity || 0) - parseFloat(row?.credit_note_qty || 0);
            var oneQtydiscAmt = (parseFloat(j?.discount_amount) / parseFloat(j?.quantity)) * availed_sess;
            if (availed_sess > 0) {
              availed_amt += availed_sess * j?.price - oneQtydiscAmt;
              availed_amt_without_tax += availed_amt;
              // console.log('pkg1', availed_amt);
              var singleVat = (parseFloat(j?.vat) / parseFloat(j?.quantity)) * availed_sess;
              availed_amt = taxE > 0 ? availed_amt : availed_amt + singleVat;
              // console.log('pkg2', availed_amt);
            }

            // with tax calc
            var discAmt = (j?.price * j?.discount) / 100;
            var calcPrice = j?.price - discAmt;
            var invQty = parseFloat(j?.inv_quantity || 0) - parseFloat(j?.credit_note_qty || 0);
            availed_with_inv_qty += invQty * calcPrice;
            var singleVat = (parseFloat(j?.vat) / parseFloat(j?.quantity)) * invQty;
            availed_with_inv_qty = taxE > 0 ? availed_with_inv_qty : availed_with_inv_qty + singleVat;
            invQtyTotal += parseFloat(j?.inv_quantity || 0);

            // total receipt amt
            // j?.invoice_amount?.map((invItem) => {
            //   receiptTotal += invItem?.receipt_amount;
            // });
          });
        }
      }
    });

    receiptTotal = parseFloat(row?.invoice_receipt || 0);
    const { methodString, transIDString } = handlePayModesValues(row);
    pkgPriceWithoutTax = getFixedAmount(grossAmount) - getFixedAmount(discountAmount);
    var pTotal = parseFloat(row?.receipt_amount) + parseFloat(row?.credit_applied);
    receiptPlusPaidTotal = receiptTotal + pTotal;
    balance_amt = parseFloat(row?.grand_total) - availed_amt;
    balance_amt_without_tax = parseFloat(row?.grand_total) - availed_amt_without_tax;

    // console.log({ taxE, availed_amt, balance_amt, receiptPlusPaidTotal, availed_with_inv_qty, receiptTotal });

    // patient balance
    if (receiptPlusPaidTotal >= availed_with_inv_qty) {
      // console.log(1);
      var pAmt = receiptPlusPaidTotal - availed_with_inv_qty;
      patient_balance = pAmt > 0 ? `(${fNumber(pAmt)})` : '-';
    } else {
      // console.log(2);
      var pAmt = availed_with_inv_qty - receiptPlusPaidTotal;
      patient_balance = pAmt > 0 ? `${fNumber(pAmt)}` : '-';
    }
    // pending total
    var value1 = parseFloat(row?.pending_amount || 0) - receiptTotal;
    pending_total = receiptTotal >= parseFloat(row?.pending_amount || 0) ? 0 : fNumber(value1);

    var newRow = {
      id: row?.id,
      invoice_qty: invQtyTotal,
      create_date: row?.create_date,
      first_name: row?.patient_information?.first_name || '',
      middle_name: row?.patient_information?.middle_name || '',
      family_name: row?.patient_information?.family_name || '',
      reference_mrn: row?.patient_information?.reference_mrn || '',
      patient_mrn: row?.patient_information?.patient_mrn || '',
      patient_id: row?.patient_information?.patient_id || '',
      iqama_id_no: row?.patient_information?.iqama_id_no || '',
      country_name: row?.patient_information?.country_information?.name || 'N/A',
      // speciality_name: row?.speciality_name || '',
      speciality_name: row?.practitioners?.map((i) => i?.speciality_information?.name)?.toString() || 'N/A',
      staff_id: row?.staff_id,
      // practitioner_name: row?.staff_id ? row?.pract?.practitioner_name : 'N/A',
      practitioner_name: row?.practitioners?.map((i) => i?.staff_information?.name)?.toString() || 'N/A',
      paid_status: row?.paid_status,
      status: row?.status,
      grand_total: row?.grand_total,
      paid_total: pTotal,
      // pending_total: row?.pending_total,
      quantity: row?.quantity,
      credit_note_qty: row?.credit_note_qty,
      consumed_qty: row?.consumed_qty,
      srvCodeStr: srvCodeArr.toString(),
      srvDescStr: srvDescArr.toString(),
      pkgCodeStr: pkgCodeArr.toString(),
      pkgOtherCodeStr: pkgOtherCodeArr.toString(),
      pkgDescStr: pkgDescArr.toString(),
      methodString,
      transIDString,
      tax: row?.vat_amt,
      taxE: row?.vat_exempt_amt,
      grossAmount: row?.gross_amt,
      discountAmount: row?.discount_amt,
      pkgPriceWithoutTax: row?.before_vat_amt,
      receiptTotal: row?.invoice_receipt,
      receiptPlusPaidTotal,
      availed_sess,
      availed_amt,
      balance_amt,
      patient_balance,
      availed_amt_without_tax: availed_amt_without_tax,
      balance_amt_without_tax,
      pending_total,
    };

    var newStatus = PkgAssignmentStatus(newRow);
    newRow.status = newStatus;

    newFormatedArr.push(newRow);
  });

  return newFormatedArr;
};

const ReportsSlice = createSlice({
  name: 'reports',
  initialState: {
    approvalSummaryList: [],
    dailyCashSummaryList: [],
    dailyCashSummaryTotalObj: [],
    packageSummaryList: [],
    packageAssignmentList: [],
    receiptPaymentList: [],
    pkgRefundSummaryList: [],
    creditCompanySummaryList: [],
    scheduledBookedSummaryList: [],
    appointmentSummaryList: [],
    patientAnalysisSummaryList: [],
    buSpSubSpAndStaffList: [],
    reportBUList: [],
    reportBUInsuranceList: [],
    reportBUCreditList: [],
    reportMultiInsurancePolicyList: [],
    reportReceptionistUsersList: [],
    selectedInsurance: [],
    patientsReferralsData: [],
    selectedPolicy: [],
    selectedReceptionist: [],
    selectedStaff: [],
    reportSpecialityList: [],
    reportSubSpecialityList: [],
    reportDoctorList: [],
    tawniyaSummaryList: [],
    bupaSummaryList: [],
    aletihadSummaryList: [],
    footerDataInformation: null,
    externalReferrals: [],
    medgulfSummaryList: [],
    malathSummaryList: [],
    tcsSummaryList: [],
    nextCareHealthSummaryList: [],
    axaSummaryLsit: [],
    dailySaleCashSummaryList: [],
    agingSummaryList: [],
    insuranceReportList: [],
    invoiceServiceSaleSummaryList: [],
    searchUsedServicesList: [],
    patientDataBySearchList: [],
    invoiceSaleSummaryList: [],
    dailySaleInsuranceSummaryList: [],
    incentiveReportList: [],
    discountReportList: [],
    invoiceSummaryList: [],
    salesReportList: [],
    monthlySalesSummaryList: [],
    practionerSaleReportList: [],
    patientClinicReportList: [],
    approvalSaleReportList: [],
    patientReferralsRptList: [],
    docApptClinicSummaryList: [],
    doctorScheduledSummaryList: [],
    docScheduledDrillDownSummaryList: [],
    filtersAppointmentCancelationReport: {
      patient_ids: '',
      speciality_ids: [],
      sub_speciality_ids: [],
      staff_ids: [],
      branch_id: '',
      start_date: null,
      end_date: null,
      start_point: 0,
      limit: 10,
      appointment_status: '',
      invoice_status: '',
      service_type: '',
    },
    filtersPatientReferrals: {
      from_business_unit_id: '',
      to_business_unit_id: '',
      from_staff_id: '', //referer by
      to_staff_id: '', // refered to
      patient_id: '',
      service_order_number: '',
      invoice_number: '',
      referral_code: '',
      start_date: '',
      end_date: '',
      status: '',
      start_point: 0,
      limit: 10,
    },
    filtersExternalReferrals: {
      business_unit_id: '',
      referral_id: '',
      patient_id: '',
      order_number: '',
      invoice_number: '',
      start_date: '',
      end_date: '',
    },
    filtersAppointmentDailyReport: {
      patient_ids: '',
      speciality_ids: [],
      sub_speciality_ids: [],
      staff_ids: [],
      branch_id: '',
      start_date: null,
      end_date: null,
      start_point: 0,
      limit: 10,
      appointment_status: '',
      invoice_status: '',
      service_type: '',
    },
    filtersPatientDemographics: {
      business_unit_id: '',
      patient_id: '',
      created_by_id: '',
      gender: '',
      start_date: '',
      country_id: '',
      bill_type: '',
      end_date: '',
      start_point: 0,
      limit: 10,
    },
    filtersPatientFiles: {
      patient_id: '',
      gender: '',
      nationality: {},
      status: '',
      bill_type: '',
      location: '',
      marital_status: '',
    },
    filtersPatientBalance: {
      patient_id: '',
      start_date: '',
      bill_type: '',
      end_date: '',
    },
    filtersPatientsBalance2: {
      patient_id: '',
      type: 'All',
      start_date: '',
      end_date: '',
    },
    filtersAllAppointmentReport: {
      patient_ids: '',
      speciality_ids: [],
      sub_speciality_ids: [],
      staff_ids: [],
      branch_id: '',
      start_date: null,
      end_date: null,
      start_point: 0,
      limit: 10,
      appointment_status: '',
      service_type: '',
    },
    filtersBupa: {
      start_date: '',
      end_date: '',
      performa_number: '',
    },
    filtersTawuniya: {
      start_date: '',
      end_date: '',
      performa_number: '',
    },
    filtersReceiptPayment: {
      start_date: '',
      end_date: '',
      business_unit_id: '',
      staff_id: [],
      patient_id: '',
      receipt_type: '',
      status: '',
      created_by_id: [],
    },
    filtersAlEtihad: {
      start_date: '',
      end_date: '',
      performa_number: '',
    },
    filtersAppointmentAnalytics: {
      appointment_status: '',
      staff_ids: [],
      branch_id: '',
      type: 'practitioner', //speciality , practitioner
      speciality_ids: [],
      sub_speciality_ids: [],
      service_type: '',
      interval: 'weekly',
      start_date: getToday(),
      end_date: getToday(),
      start_point: 0,
      limit: 10,
      paymentMethodCounts: [],
    },
    reportStaffList: [],
    reportStaffSpList: [],
    filtersPatientClinicNotes: {
      business_unit_id: '',
      speciality_id: '',
      sub_specialty_id: [],
      start_date: new Date(),
      end_date: new Date(),
      created_by_id: '',
      patient_id: '',
      staff_id: '',
    },
    filtersCashCollectionReport: {
      business_unit_id: '',
      patient_id: '',
      staff_id: '',
      payment_type: '',
      user: [],
      start_date: '',
      end_date: '',
    },
    filterPackageRefundReport: {
      search: '',
      business_unit_id: '',
      staff_id: '',
      patient_id: '',
      start_date: '',
      end_date: '',
      order_number: '',
      receipt_number: '',
    },
    filtersPatientStatusReport: {
      bill_type: '',
      date: '',
      patient_id: '',
    },
    patientBalancesList: [],
    patientBalances2List: [],
  },
  reducers: {
    handleSelectedInsurance: (state, { payload }) => {
      state.selectedInsurance = payload;
    },
    handleFiltersPatientDemographics: (state, { payload }) => {
      state.filtersPatientDemographics[payload.check] = payload.value;
    },
    handleFiltersPatientBalance: (state, { payload }) => {
      state.filtersPatientBalance[payload.check] = payload.value;
    },
    handleFiltersBubaReport: (state, { payload }) => {
      if (payload?.check === 'changeValue') {
        state.filtersBupa[payload?.name] = payload?.value;
      } else if (payload?.check === 'replaceObj') {
        state.filtersBupa = payload?.value;
      }
    },
    handleFiltersReceiptPaymentReport: (state, { payload }) => {
      if (payload?.check === 'CHANGE_VALUE') {
        state.filtersReceiptPayment[payload?.name] = payload?.value;
      } else if (payload?.check === 'REPLACE_OBJ') {
        state.filtersReceiptPayment = payload?.value;
      }
    },
    handleFiltersPatientFiles: (state, { payload }) => {
      if (payload?.check === 'CHANGE_VALUE') {
        state.filtersPatientFiles[payload?.name] = payload?.value;
      } else if (payload?.check === 'REPLACE_OBJ') {
        state.filtersPatientFiles = payload?.value;
      }
    },
    clearFiltersBupareport: (state, { payload }) => {
      state.filtersBupa = {
        start_date: '',
        end_date: '',
        patient_id: '',
        performa_number: '',
      };
    },
    handleFiltersTawuniyaReport: (state, { payload }) => {
      if (payload?.check === 'changeValue') {
        state.filtersTawuniya[payload?.name] = payload?.value;
      } else if (payload?.check === 'replaceObj') {
        state.filtersTawuniya = payload?.value;
      }
    },
    ClearFiltersTawuniyaReport: (state, { payload }) => {
      state.filtersTawuniya = {
        start_date: '',
        end_date: '',
        patient_id: '',
        performa_number: '',
      };
    },
    handleFiltersAlEtihadReport: (state, { payload }) => {
      if (payload?.check === 'changeValue') {
        state.filtersAlEtihad[payload?.name] = payload?.value;
      } else if (payload?.check === 'replaceObj') {
        state.filtersAlEtihad = payload?.value;
      }
    },

    handleFiltersPatientsBalance2: (state, { payload }) => {
      state.filtersPatientsBalance2[payload.check] = payload.value;
    },
    handleFiltersPatientStatusReport: (state, { payload }) => {
      state.filtersPatientStatusReport[payload.check] = payload.value;
    },
    handleFiltersAppointmentDailyReport: (state, { payload }) => {
      state.filtersAppointmentDailyReport[payload.check] = payload.value;
    },
    handleFiltersAppointmentCancelationReport: (state, { payload }) => {
      state.filtersAppointmentCancelationReport[payload.check] = payload.value;
    },
    handleFiltersAppointmentAnalytics: (state, { payload }) => {
      state.filtersAppointmentAnalytics[payload.check] = payload.value;
    },
    handleFiltersPatientsReferrals: (state, { payload }) => {
      state.filtersPatientReferrals[payload.check] = payload.value;
    },
    handleSetFooterData: (state, { payload }) => {
      state.footerDataInformation = payload;
    },
    handleFiltersExternalReferrals: (state, { payload }) => {
      state.filtersExternalReferrals[payload.check] = payload?.value;
    },
    handleFiltersExternalReferralsReset: (state, { payload }) => {
      state.filtersExternalReferrals = {
        referral_id: '',
        patient_id: '',
        order_number: '',
        invoice_number: '',
        start_date: '',
        end_date: '',
      };
    },
    handleFiltersAllAppointmentReport: (state, { payload }) => {
      state.filtersAllAppointmentReport[payload.check] = payload.value;
    },
    handleFiltersCashCollectionReport: (state, { payload }) => {
      state.filtersCashCollectionReport[payload.check] = payload.value;
    },
    handleFilterPackageRefundReport: (state, { payload }) => {
      state.filterPackageRefundReport[payload.check] = payload.value;
    },
    handleFiltersPatientClinicNotes: (state, { payload }) => {
      state.filtersPatientClinicNotes[payload.check] = payload.value;
    },
    handleSelectedPolicy: (state, { payload }) => {
      state.selectedPolicy = payload;
    },
    handleSelectedReceptionist: (state, { payload }) => {
      state.selectedReceptionist = payload;
    },
    handleSpSubSpStaff: (state, { payload }) => {
      const { check, newData } = payload;
      if (check === 'sp') {
        var arr1 = [];
        var arr2 = [];
        newData?.sub_specialities?.map((item, index) => {
          arr1.push(item);
          if (index === 0) {
            item?.doctorInfo?.map((docItem) => {
              arr2.push(docItem);
            });
          }
        });
        state.reportSubSpecialityList = arr1;
        state.reportDoctorList = arr2;
      } else if (check === 'sub') {
        // var arr = [];
        // newData?.doctorInfo?.map((docItem) => {
        //   arr.push(docItem);
        // });
        state.reportDoctorList = newData?.doctorInfo;
      } else if (check === 'doc') {
        state.selectedStaff = newData;
      } else if (check === 'anltcDoc') {
        state.reportDoctorList = newData;
      } else if (check === 'clear') {
        state.reportSpecialityList = newData;
      }
    },
    handlePatientBalanceInnerTable: (state, { payload }) => {
      var arr = [...state.patientBalancesList.data];
      arr[payload?.index].innerArr = payload?.newList;
      state.patientBalancesList.data = arr;
    },
  },
  extraReducers: {
    ['reports/GetApprovalSummary/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.approvalSummaryList = data;
      }
    },
    ['reports/GetDailyCashSummary/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.dailyCashSummaryList = data;
        // var modeObj = {};
        // var vatTotal = 0;
        // var beforeVatTotal = 0;
        // var finalTotal = 0;
        // data?.data?.forEach((item) => {
        //   if (item?.receipt_status !== 'Cancelled') {
        //     var isVale = item?.mode ? item?.mode : item?.payment_method;
        //     if (modeObj.hasOwnProperty(isVale)) {
        //       modeObj[isVale] = modeObj[isVale] + item?.amount;
        //     } else {
        //       modeObj[isVale] = item?.amount;
        //     }
        //     var vatAmt = 0;
        //     if (item?.country_id !== 191) {
        //       vatAmt = (item?.amount / 100) * 15;
        //     }
        //     beforeVatTotal += item?.amount - vatAmt;
        //     vatTotal += vatAmt;
        //   }
        // });

        // Object?.keys(modeObj).map((key, index) => {
        //   finalTotal += modeObj[key];
        // });
        // state.dailyCashSummaryTotalObj = {
        //   ...modeObj,
        //   'Before Vat': beforeVatTotal.toFixed(2),
        //   Vat: vatTotal.toFixed(2),
        //   Receipt: finalTotal,
        // };
        const totalAmt = data?.calculation?.reduce((a, object) => {
          return a + parseFloat(object?.amount);
        }, 0);
        state.dailyCashSummaryTotalObj = [
          ...data?.calculation,
          {
            mode: 'Total',
            amount: totalAmt,
          },
          {
            mode: 'Cancelled',
            amount: data?.cancel_total || 0,
          },
        ];
      }
    },
    ['reports/GetPackageSummary/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        var newList = [];
        data?.data?.map((i) => {
          newList.push({
            ...i,
            docStr: i?.practitioners?.map((i) => i?.staff_information?.name)?.toString(),
            specialityStr: i?.practitioners?.map((i) => i?.speciality_information?.name)?.toString(),
            pkgQty: i?.services?.reduce((a, c) => a + Number(c?.quantity || 0), 0),
          });
        });
        state.packageSummaryList = {
          ...data,
          data: newList,
        };
      }
    },
    ['reports/GetPackageAssignment/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        const newArr = handlePkgRptData(data?.data);
        state.packageAssignmentList = { ...data, data: newArr };
      }
    },
    ['reports/GetPackageRefundSummary/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.pkgRefundSummaryList = data;
      }
    },
    ['reports/GetCreditCompanySummary/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.creditCompanySummaryList = data;
      }
    },
    ['reports/GetScheduledBookedSummary/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.scheduledBookedSummaryList = data;
      }
    },
    ['reports/GetAppointmentSummary/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.appointmentSummaryList = data;
      }
    },
    ['reports/GetPatientAnalysisSummary/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.patientAnalysisSummaryList = data;
      }
    },
    ['reports/GetTawniyaSummary/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.tawniyaSummaryList = data;
      }
    },
    ['reports/GetBupaSummary/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.bupaSummaryList = data;
      }
    },
    ['reports/GetAlEtihadSummary/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.aletihadSummaryList = data;
      }
    },
    ['reports/GetMedgulfSummary/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.medgulfSummaryList = data;
      }
    },
    ['reports/GetMalathSummary/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.malathSummaryList = data;
      }
    },
    ['reports/GetTcsSummary/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.tcsSummaryList = data;
      }
    },
    ['reports/GetNextCareHealthSummary/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.nextCareHealthSummaryList = data;
      }
    },
    ['reports/GetAxaSummary/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.axaSummaryLsit = data;
      }
    },
    ['reports/GetBuSpSubSpAndStaff/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.reportSpecialityList = data?.data;
      }
    },
    ['reports/GetReportBUApi/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.reportBUList = data?.data;
      }
    },
    ['reports/GetReportBUInsurance/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.reportBUInsuranceList = data?.data;
      }
    },
    ['reports/GetReportBUCredit/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.reportBUCreditList = data?.data;
      }
    },
    ['reports/GetReportMultiInsurancePolicy/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.reportMultiInsurancePolicyList = data?.data;
      }
    },
    ['reports/GetReportReceptionistUsers/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.reportReceptionistUsersList = data?.data;
      }
    },
    ['reports/GetDailySaleCashSummary/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.dailySaleCashSummaryList = data;
      }
    },
    ['reports/GetAgingSummary/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.agingSummaryList = data || [];
      }
    },
    ['reports/GetExternalReferral/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.externalReferrals = data?.data;
      }
    },
    ['reports/GetInsuranceReport/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.insuranceReportList = data;
      }
    },
    ['reports/GetReceiptPaymentSummary/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.receiptPaymentList = data;
      }
    },
    ['reports/GetInvoiceServiceSaleSummary/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.invoiceServiceSaleSummaryList = data;
      }
    },
    ['reports/SearchUsedServices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.searchUsedServicesList = data?.data;
      }
    },
    ['reports/GetPatientReferralsRpt/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.patientReferralsRptList = data;
      }
    },
    ['reports/GetPatientDataBySearch/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.patientDataBySearchList = data?.data;
      }
    },
    ['reports/GetInvoiceSaleSummary/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.invoiceSaleSummaryList = data;
      }
    },
    ['reports/GetDailySaleInsuranceSummary/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.dailySaleInsuranceSummaryList = data;
      }
    },
    ['reports/GetIncentiveReport/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.incentiveReportList = data;
      }
    },
    ['reports/GetDiscountReport/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.discountReportList = data;
      }
    },
    ['reports/GetSalesReport/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.salesReportList = data;
      }
    },
    ['reports/GetMonthlySalesReport/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.monthlySalesSummaryList = data;
      }
    },
    ['reports/GetPractionerSaleReport/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.practionerSaleReportList = data;
      }
    },
    ['reports/GetPatientClinicReport/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.patientClinicReportList = data;
      }
    },
    ['reports/GetReportStaff/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.reportStaffList = data?.data;
      }
    },
    ['reports/GetReportStaffSp/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.reportStaffSpList = data?.data;
      }
    },
    ['reports/GetApprovalSaleReport/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.approvalSaleReportList = data;
      }
    },
    ['reports/GetPatientReferrals/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.patientsReferralsData = data?.data;
      }
    },
    ['reports/GetPatientBalanceReport/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.patientBalancesList = data;
      }
    },
    ['reports/GetPatientDCBalance2Report/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.patientBalances2List = data;
      }
    },
    ['reports/GetInvoiceSummary/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.invoiceSummaryList = data;
      }
    },
    ['reports/GetDoctorApptClinicReport/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.docApptClinicSummaryList = data;
      }
    },
    ['reports/GetDoctorScheduledReport/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.doctorScheduledSummaryList = data;
      }
    },
    ['reports/GetDoctorScheduledDrillDownReport/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.docScheduledDrillDownSummaryList = data;
      }
    },
  },
});

export const {
  handleSelectedInsurance,
  handleSelectedPolicy,
  handleSelectedReceptionist,
  handleFiltersAppointmentDailyReport,
  handleFiltersPatientDemographics,
  handleFiltersPatientBalance,
  handleFiltersBubaReport,
  handleFiltersTawuniyaReport,
  handleFiltersAlEtihadReport,
  handleFiltersPatientsBalance2,
  handleFiltersPatientStatusReport,
  handleFiltersAppointmentCancelationReport,
  handleFiltersExternalReferralsReset,
  handleFiltersAppointmentAnalytics,
  handleFiltersAllAppointmentReport,
  handleSetFooterData,
  handleFiltersPatientClinicNotes,
  handleFiltersPatientsReferrals,
  handleFiltersExternalReferrals,
  handleSpSubSpStaff,
  handleFiltersReceiptPaymentReport,
  clearFiltersBupareport,
  handleFiltersCashCollectionReport,
  ClearFiltersTawuniyaReport,
  ClearFiltersAlEtihadReport,
  handleFilterPackageRefundReport,
  handlePatientBalanceInnerTable,
  handleFiltersPatientFiles,
} = ReportsSlice.actions;

export default ReportsSlice.reducer;
