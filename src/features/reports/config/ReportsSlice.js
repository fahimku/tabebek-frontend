import { createSlice } from '@reduxjs/toolkit';

const ReportsSlice = createSlice({
  name: 'reports',
  initialState: {
    approvalSummaryList: [],
    dailyCashSummaryList: [],
    dailyCashSummaryTotalObj: {},
    packageSummaryList: [],
    packageAssignmentList: [],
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
    selectedPolicy: [],
    selectedReceptionist: [],
    selectedStaff: [],
    reportSpecialityList: [],
    reportSubSpecialityList: [],
    reportDoctorList: [],
    tawniyaSummaryList: [],
    bupaSummaryList: [],
    medgulfSummaryList: [],
    malathSummaryList: [],
    tcsSummaryList: [],
    nextCareHealthSummaryList: [],
    axaSummaryLsit: [],
    dailySaleCashSummaryList: [],
    agingSummaryList: [],
    invoiceServiceSaleSummaryList: [],
    searchUsedServicesList: [],
    patientDataBySearchList: [],
    invoiceSaleSummaryList: [],
    dailySaleInsuranceSummaryList: [],
    incentiveReportList: [],
    discountReportList: [],
    salesReportList: [],
    monthlySalesSummaryList: [],
    practionerSaleReportList: [],
    patientClinicReportList: [],
    approvalSaleReportList: [],
  },
  reducers: {
    handleSelectedInsurance: (state, { payload }) => {
      state.selectedInsurance = payload;
    },
    handleCashReportTotal: (state, { payload }) => {
      if (payload.check === 'total') {
        var modeObj = {};
        var finalTotal = 0;
        payload.arr?.forEach((item) => {
          item?.payment_method.forEach(function (d) {
            if (modeObj.hasOwnProperty(d.payment_method)) {
              modeObj[d.payment_method] = modeObj[d.payment_method] + d.amount;
            } else {
              modeObj[d.payment_method] = d.amount;
            }
          });
        });
        Object?.keys(modeObj).map((key, index) => {
          finalTotal += modeObj[key];
        });
        state.dailyCashSummaryTotalObj = { ...modeObj, final: finalTotal };
      } else {
        state.dailyCashSummaryTotalObj = {};
      }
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
      }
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
        var modeObj = {};
        var finalTotal = 0;
        data?.data?.forEach((item) => {
          item?.payment_method.forEach(function (d) {
            if (modeObj.hasOwnProperty(d.payment_method)) {
              modeObj[d.payment_method] = modeObj[d.payment_method] + d.amount;
            } else {
              modeObj[d.payment_method] = d.amount;
            }
          });
        });
        Object?.keys(modeObj).map((key, index) => {
          finalTotal += modeObj[key];
        });
        state.dailyCashSummaryTotalObj = { ...modeObj, final: finalTotal };
      }
    },
    ['reports/GetPackageSummary/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.packageSummaryList = data;
      }
    },
    ['reports/GetPackageAssignment/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.packageAssignmentList = data;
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
        state.agingSummaryList = data;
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
    ['reports/GetApprovalSaleReport/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.approvalSaleReportList = data;
      }
    },
  },
});

export const {
  handleSelectedInsurance,
  handleCashReportTotal,
  handleSelectedPolicy,
  handleSelectedReceptionist,
  handleSpSubSpStaff,
} = ReportsSlice.actions;

export default ReportsSlice.reducer;
