import { createSlice } from '@reduxjs/toolkit';
import Message from 'react-pdf/dist/cjs/Message';
import { toast } from 'react-toastify';

const initialState = {
  ModeOfPaymentsList: [],
  ModeOfPaymentData: null,
  accountsList: [],
  businessUnitsList: [],
  branchTaxList: [],
};

const ModeOfPaymentsSlice = createSlice({
  name: 'ModeOfPayments',
  initialState,
  reducers: {
    handleEditData: (state, action) => {
      state.ModeOfPaymentData = action.payload;
    },
  },
  extraReducers: {
    ['ModeOfPayments/GetAccounts/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.accountsList = data?.data;
      }
    },
    ['ModeOfPayments/DeletePaymentMethod/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['ModeOfPayments/UpdatePaymentMethod/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['ModeOfPayments/GetBusinessUnits/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.businessUnitsList = data?.data;
      }
    },
    ['ModeOfPayments/GetPaymentMode/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.ModeOfPaymentsList = data?.data;
      }
    },
    ['ModeOfPayments/AddPaymentMode/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['ModeOfPayments/EditPaymentMethod/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.ModeOfPaymentData = data.data;
      }
    },
    ['ModeOfPayments/GetBranchTax/fulfilled']: (state, { payload }) => {
      if (payload?.status === 200) {
        state.branchTaxList = payload?.data?.data;
      }
    },
  },
});

export const { handleEditData } = ModeOfPaymentsSlice.actions;

export default ModeOfPaymentsSlice.reducer;
