import { createSlice } from '@reduxjs/toolkit';
import moment from 'moment';
import { toast } from 'react-toastify';

const ApprovalSlice = createSlice({
  name: 'approval',
  initialState: {
    pendingAprlFilter: {
      start_date: moment(new Date()),
      end_date: moment(new Date()),
      patient_id: '',
      staff_id: '',
      insurance_company_id: '',
      order_number: '',
    },
    pendingAprList: [],
    singlePendingApr: {},
    inProgressAprList: [],
    singleinProgressApr: {},
    reviewAprList: [],
    singleReviewApr: {},
    completedAprList: [],
    ucafDataList: {},
    singleCompletedApr: {},
    checkedArr: [],
    completedApprovalUcafList: {},
    approvalDoctors: [],
    aprlInsuranceList: [],
  },
  reducers: {
    handlePendingFilters: (state, { payload }) => {
      if (payload?.check === 'changeValue') {
        state.pendingAprlFilter[payload?.name] = payload?.value;
      } else if (payload?.check === 'replaceObj') {
        state.pendingAprlFilter = payload;
      }
    },
    handleUcafData: (state, _) => {
      state.ucafDataList = {};
    },
    handleEmptyData: (state, _) => {
      state.singleReviewApr = {};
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
    handleReviewedApprovals: (state, { payload }) => {
      const arr = [...state.singleReviewApr?.serviceList];
      arr[payload?.selectedIndex].checkbox_status = payload.value;
      state.singleReviewApr = { ...state.singleReviewApr, serviceList: arr };
    },
    handlePendingApprovals: (state, { payload }) => {
      const arr = [...state.singlePendingApr?.serviceList];
      arr[payload?.selectedIndex].checkbox_status = payload.value;
      state.singlePendingApr = { ...state.singlePendingApr, serviceList: arr };
    },
    handleInprogressTable: (state, { payload }) => {
      var arr = [...state.singleinProgressApr?.serviceList];

      if (payload.check === 'qty') {
        if (Number(payload.value) <= 0) {
          arr[payload?.index].approval_qty = 1;
          arr[payload?.index].approval_gross_price = 1 * arr[payload?.index].approval_unit_price;
        } else if (payload.value < arr[payload?.index].quantity) {
          arr[payload?.index].approval_qty = payload.value;
          arr[payload?.index].approval_gross_price = payload.value * arr[payload?.index].approval_unit_price;
        } else {
          arr[payload?.index].approval_qty = arr[payload?.index].quantity;
          arr[payload?.index].approval_gross_price =
            arr[payload?.index].quantity * arr[payload?.index].approval_unit_price;
        }
      } else if (payload.check === 'approveGrossPrice') {
        if (payload.value < arr[payload?.index].gross_amount) {
          arr[payload?.index].approval_gross_price = payload.value;

          // arr[payload?.index].approval_gross_price =
          //   payload.value * arr[payload?.index].approval_qty;
        } else {
          arr[payload?.index].approval_gross_price = arr[payload?.index].gross_amount;

          // arr[payload?.index].approval_gross_price =
          //   arr[payload?.index].unit_price * arr[payload?.index].approval_qty;
        }
      } else if (payload.check === 'checkbox') {
        arr[payload?.index].checkbox_status = payload.value;
      } else if (payload.check === 'checkedArr') {
        var arr1 = [];
        arr?.map((item, index) => {
          if (item?.checkbox_status) {
            arr1.push(index);
          }
        });
        state.checkedArr = arr1;
      }
      state.singleinProgressApr = {
        ...state.singleinProgressApr,
        serviceList: arr,
      };
    },

    handleReviewedTable: (state, { payload }) => {
      var arr = [...state.singleReviewApr?.serviceList];

      if (payload.check === 'qty') {
        if (Number(payload.value) <= 0) {
          arr[payload?.index].approval_qty = '';
          arr[payload?.index].approval_gross_price = 0 * arr[payload?.index].approval_unit_price;
        } else if (Number(payload.value) < arr[payload?.index].quantity) {
          arr[payload?.index].approval_qty = Number(payload.value);
          arr[payload?.index].approval_gross_price = Number(payload.value) * arr[payload?.index].approval_unit_price;
        } else {
          arr[payload?.index].approval_qty = arr[payload?.index].quantity;
          arr[payload?.index].approval_gross_price =
            arr[payload?.index].quantity * arr[payload?.index].approval_unit_price;
        }
      } else if (payload.check === 'approveUnitPrice') {
        if (payload.value < arr[payload?.index].unit_price) {
          arr[payload?.index].approval_unit_price = payload.value;

          arr[payload?.index].approval_gross_price = payload.value * arr[payload?.index].approval_qty;
        } else {
          arr[payload?.index].approval_unit_price = arr[payload?.index].unit_price;

          arr[payload?.index].approval_gross_price = arr[payload?.index].unit_price * arr[payload?.index].approval_qty;
        }
      } else if (payload.check === 'checkbox') {
        arr[payload?.index].checkbox_status = payload.value;
      }
      state.singleReviewApr = {
        ...state.singleReviewApr,
        serviceList: arr,
      };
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
      }
    },
    ['approval/ReviewAprStatus/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },

    ['approval/GetCompletedApr/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.completedAprList = data;
      }
    },
    ['approval/ViewCompletedApr/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleCompletedApr = data?.data;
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
  },
});

export const {
  handlePendingFilters,
  handleUcafData,
  handleApprovalList,
  handlePendingApprovals,
  handleInprogressTable,
  handleReviewedTable,
  handleReviewedApprovals,
  handleEmptyData,
} = ApprovalSlice.actions;

export default ApprovalSlice.reducer;
