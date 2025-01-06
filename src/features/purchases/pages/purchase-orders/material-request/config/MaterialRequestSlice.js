import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const MaterialRequestSlice = createSlice({
  name: 'materialRequest',
  initialState: {
    materialRequestList: [],
    productList: [],
    rowsListAdded: [],
    activityLogs: [],
    singleMtReq: null,
    materialRequestFilters: {
      transaction_date: '', // custom date picker
      required_by: '',
      business_unit_id: '', // dropdown loggedin
      target_warehouse_id: '', // dropdown
      status: '',
      code: '', // input number
      draft_number: '', // input number
      user_id: '', // input number
    },
  },
  reducers: {
    handleMaterialRequestFilter: (state, { payload }) => {
      state.materialRequestFilters[payload.check] = payload.value;
    },
    handleResetAllMtReq: (state, { payload }) => {
      state.rowsListAdded = [];
      state.productList = [];
      state.activityLogs = [];
      state.singleMtReq = null;
    },
    resetMaterialRequestRow: (state, { payload }) => {
      state.rowsListAdded = [];
    },

    handleMtReqActivityLogs: (state, { payload }) => {
      const arr = [...state.activityLogs];
      if (payload?.check === 'addUpdate') {
        const addOrReplace = (arr, newObj) => [...arr.filter((o) => o.id !== newObj.id), { ...newObj }];
        state.activityLogs = addOrReplace(arr, payload);
      } else {
        state.activityLogs = [];
      }
    },
    handleDeleteRow: (state, { payload }) => {
      if (state.rowsListAdded && state.rowsListAdded.length > 0) {
        state.rowsListAdded = state.rowsListAdded.filter((val) => Number(val.id) !== Number(payload));
      } else {
        state.rowsListAdded = [];
      }
    },

    resetMaterialRequestFilters: () => {
      state.materialRequestFilters = {
        transaction_date: '', // custom date picker
        required_by: '',
        business_unit_id: '', // dropdown loggedin
        target_warehouse_id: '', // dropdown
        status: '',
        user_id: '', // input number
        code: '', // input number
        draft_number: '', // input number
      };
    },
  },
  extraReducers: {
    ['materialRequest/GetMaterialRequests/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.materialRequestList = data?.data;
      }
    },
    ['materialRequest/SearchProductList/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.productList = data?.data;
      }
    },
    ['materialRequest/AddMaterialRequest/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['materialRequest/UpdateMaterialRequest/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['materialRequest/GetSingleProduct/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        // const alreadyAdded = state.rowsListAdded.some((val) => val.id === data?.data?.id);
        state.rowsListAdded.push({ newAdded: true, ...data?.data });
        // if (alreadyAdded) {
        //   toast.warn('Item already added.');
        // } else {
        //   state.rowsListAdded.push(data?.data);
        // }
      }
    },
    ['materialRequest/GetSingleMaterialRequest/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.rowsListAdded = data?.data?.items || [];
        state.singleMtReq = data?.data || null;
      }
    },
    ['materialRequest/SearchPurchaseVendors/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.purchaseVendorsList = data;
      }
    },
    ['materialRequest/SearchPurchaseVendors/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.purchaseVendorsList = data;
      }
    },
    ['materialRequest/SearchPurchaseProducts/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.purchaseProductsList = data;
      }
    },
  },
});

export const {
  handleMaterialRequestFilter,
  handleDeleteRow,
  handleMtReqActivityLogs,
  resetMaterialRequestFilters,
  resetMaterialRequestRow,
  handleResetAllMtReq,
} = MaterialRequestSlice.actions;

export default MaterialRequestSlice.reducer;
