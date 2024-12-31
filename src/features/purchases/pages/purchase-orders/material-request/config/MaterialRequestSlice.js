import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const MaterialRequestSlice = createSlice({
  name: 'materialRequest',
  initialState: {
    materialRequestList: [],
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

export const { handleMaterialRequestFilter, resetMaterialRequestFilters } = MaterialRequestSlice.actions;

export default MaterialRequestSlice.reducer;
