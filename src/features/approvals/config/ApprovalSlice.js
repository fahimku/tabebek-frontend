import { createSlice } from '@reduxjs/toolkit';
import moment from 'moment';
import { toast } from 'react-toastify';
import { serviceOrderInsCalc } from 'src/features/billing-new/service-orders/insurance-service-order/utils';

const ApprovalSlice = createSlice({
  name: 'approval',
  initialState: {
    pendingAprlFilter: {
      start_date: null,
      end_date: null,
      patient_id: '',
      staff_id: '',
      insurance_company_id: '',
      order_number: '',
    },
    inProgressAprlFilter: {
      start_date: null,
      end_date: null,
      patient_id: '',
      staff_id: '',
      insurance_company_id: '',
      order_number: '',
    },
    reviewedAprlFilter: {
      start_date: null,
      end_date: null,
      patient_id: '',
      staff_id: '',
      insurance_company_id: '',
      order_number: '',
      approval_number: '',
    },
    completedAprlFilter: {
      start_date: null,
      end_date: null,
      patient_id: '',
      staff_id: '',
      insurance_company_id: '',
      draft_number: '',
      order_number: '',
      approval_number: '',
      performa_number: '',
    },
    rejectedAprlFilter: {
      start_date: null,
      end_date: null,
      patient_id: '',
      staff_id: '',
      insurance_company_id: '',
      draft_number: '',
      order_number: '',
      approval_number: '',
    },
    pendingAprList: [],
    singlePendingApr: {},
    inProgressAprList: [],
    singleinProgressApr: {},
    reviewAprList: [],
    singleReviewApr: {},
    completedAprList: [],
    rejectedAprList: [],
    ucafDataList: {},
    singleCompletedApr: {},
    singleRejectedApr: {},
    checkedArr: [],
    completedApprovalUcafList: {},
    approvalDoctors: [],
    aprlInsuranceList: [],
    pendingSelectedArr: [],
    inProcessSelectedArr: [],
    reviewedSelectedArr: [],
    completedSelectedArr: [],
    autoSOObj: null,
  },
  reducers: {
    handlePendingFilters: (state, { payload }) => {
      if (payload?.check === 'changeValue') {
        state.pendingAprlFilter[payload?.name] = payload?.value;
      } else if (payload?.check === 'replaceObj') {
        state.pendingAprlFilter = payload;
      }
    },
    handleInProgressFilters: (state, { payload }) => {
      if (payload?.check === 'changeValue') {
        state.inProgressAprlFilter[payload?.name] = payload?.value;
      } else if (payload?.check === 'replaceObj') {
        state.inProgressAprlFilter = payload;
      }
    },
    handleReviewedFilters: (state, { payload }) => {
      if (payload?.check === 'changeValue') {
        state.reviewedAprlFilter[payload?.name] = payload?.value;
      } else if (payload?.check === 'replaceObj') {
        state.reviewedAprlFilter = payload;
      }
    },
    handleCompletedFilters: (state, { payload }) => {
      if (payload?.check === 'changeValue') {
        state.completedAprlFilter[payload?.name] = payload?.value;
      } else if (payload?.check === 'replaceObj') {
        state.completedAprlFilter = payload;
      }
    },
    handleRejectedFilters: (state, { payload }) => {
      if (payload?.check === 'changeValue') {
        state.rejectedAprlFilter[payload?.name] = payload?.value;
      } else if (payload?.check === 'replaceObj') {
        state.rejectedAprlFilter = payload;
      }
    },
    handleUcafData: (state, _) => {
      state.ucafDataList = {};
    },
    handleEmptyData: (state, _) => {
      state.singleReviewApr = {};
      state.singleCompletedApr = {};
    },
    handlePendingApprovals: (state, { payload }) => {
      if (payload?.check === 'select') {
        state.pendingSelectedArr = payload.newArr;
      }
    },
    handleInprocessApprovals: (state, { payload }) => {
      if (payload?.check === 'select') {
        state.inProcessSelectedArr = payload.newArr;
      }
    },
    handleReviewedApprovals: (state, { payload }) => {
      if (payload?.check === 'select') {
        state.reviewedSelectedArr = payload.newArr;
      }
    },
    handleCompletedApprovals: (state, { payload }) => {
      if (payload?.check === 'select') {
        state.completedSelectedArr = payload.newArr;
      }
    },
    handleApprovalList: (state, { payload }) => {
      if (payload.check === 'pending') {
        const arr = [...state.pendingAprList.data];
        const newArr = arr.filter((item) => item?.id !== payload?.id);
        state.pendingAprList.data = newArr;
        state.pendingAprList.total_rows = arr?.length - 1;
      } else if (payload.check === 'process') {
        const arr = [...state.inProgressAprList.data];
        const newArr = arr.filter((item) => item?.id !== payload?.id);
        state.inProgressAprList.data = newArr;
        state.inProgressAprList.total_rows = arr?.length - 1;
      } else if (payload.check === 'reviewed') {
        const arr = [...state.reviewAprList.data];
        const newArr = arr.filter((item) => item?.id !== payload?.id);
        state.reviewAprList.data = newArr;
        state.reviewAprList.total_rows = arr?.length - 1;
      } else if (payload.check === 'completed') {
        const arr = [...state.completedAprList.data];
        const newArr = arr.filter((item) => item?.id !== payload?.id);
        state.completedAprList.data = newArr;
        state.completedAprList.total_rows = arr?.length - 1;
      }
    },
  },
  extraReducers: {
    ['approval/GetPendingApr/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.pendingAprList = data;
      }
    },
    ['approval/ViewPendingApr/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singlePendingApr = data?.data;
        state.pendingSelectedArr = data?.data?.services;
      }
    },
    ['approval/PendingAprStatus/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },

    ['approval/GetInprocessApr/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.inProgressAprList = data;
      }
    },
    ['approval/ViewInprocessApr/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleinProgressApr = data?.data;
        state.inProcessSelectedArr = data?.data?.services;
      }
    },
    ['approval/InprocessAprStatus/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },

    ['approval/GetReviewApr/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.reviewAprList = data;
      }
    },
    ['approval/ViewReviewApr/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleReviewApr = data?.data;
        state.reviewedSelectedArr = data?.data?.services || [];
      }
    },
    ['approval/ReviewAprStatus/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        const mainObj = data?.data?.data;

        var billArr = [];
        mainObj?.bill_services?.forEach((i) => {
          if (i?.bill_type === 'Insurance') {
            if (i?.type === 'Service') {
              billArr.push({
                ...i,
                discount: i?.implement_discount,
                discount_amount: i?.implement_discount_amount,
              });
            } else {
              var pArr = [];
              i?.services?.map((pItem) => {
                pArr.push({
                  ...pItem,
                  discount: pItem?.implement_discount,
                  discount_amount: pItem?.implement_discount_amount,
                });
              });
              billArr.push({
                ...i,
                diagnosis: i?.services?.length > 0 ? i?.services[0]?.diagnosis : [],
                services: pArr,
              });
            }
          }
        });
        var coInsMax = mainObj?.insurance_customer_information?.coinsurance_maximum;
        var coInsPatientShare = mainObj?.insurance_customer_information?.coinsurance_patient_share;
        var type = mainObj?.patient_information?.id_type;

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
        } = serviceOrderInsCalc(billArr, coInsPatientShare, coInsMax, type);
        var coInsWithVat = totalPatientShare + totalPatientVat - totalVatExmpt;
        var netInsReceivable = totalInsuranceReceivable + totalInsuranceReceivableVat;
        const combinObj = {
          gross_amount: totalGrossAmount,
          discount_amount: totalDiscountAmount,
          net_before_vat: totalBeforeVat,
          tax: totalVatAmount,
          // ..................
          citizen_vat_exemption: type === 'ID' ? totalVatExmpt : 0,
          net_amount: coInsWithVat,
          quantity: totalQty,
          receipt_amount: 0,
          co_insurance_with_vat: coInsWithVat,
          co_insurance: totalPatientShare,
          vat_on_co_insurance: totalPatientVat,
          insurance_receivable: totalInsuranceReceivable,
          vat_on_insurance_receivable: totalInsuranceReceivableVat,
          net_insurance_receivable: netInsReceivable,
        };
        state.autoSOObj = {
          ...mainObj,
          bill_services: newArr,
          insFooterObj: combinObj,
        };
        toast.success(data?.message);
      }
    },

    ['approval/GetCompletedApr/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.completedAprList = data;
        state.completedSelectedArr = data?.data?.services || [];
      }
    },
    ['approval/ViewCompletedApr/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleCompletedApr = data?.data;
      }
    },
    ['approval/UpdateCompletedApr/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['approval/GetRejectedApr/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.rejectedAprList = data;
      }
    },
    ['approval/ViewRejectedApr/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleRejectedApr = data?.data;
      }
    },
    ['approval/GetUcafData/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.ucafDataList = data?.data;
      }
    },
    ['approval/ChangeCompletedStatus/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['approval/GetPendingApprovalUcaf/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.ucafDataList = data?.data;
      }
    },
    ['approval/GetInprocessApprovalUcaf/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.ucafDataList = data?.data;
      }
    },
    ['approval/GetCompletedApprovalUcaf/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.ucafDataList = data?.data;
      }
    },
    ['approval/GetApprovalDoctors/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.approvalDoctors = data?.data;
      }
    },
    ['approval/GetAprlInsurances/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.aprlInsuranceList = data?.data;
      }
    },
    ['approval/DirectSOApprove/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['approval/DirectInvApprove/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
  },
});

export const {
  handlePendingFilters,
  handleInProgressFilters,
  handleReviewedFilters,
  handleCompletedFilters,
  handleRejectedFilters,
  handleUcafData,
  handleApprovalList,
  handlePendingApprovals,
  handleInprocessApprovals,
  handleReviewedApprovals,
  handleCompletedApprovals,
  handleEmptyData,
} = ApprovalSlice.actions;

export default ApprovalSlice.reducer;
