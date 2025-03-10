import { createSlice, current } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import { cnCashItemsCalc } from '../utils';

const CreditNoteSlice = createSlice({
  name: 'creditNote',
  initialState: {
    creditNoteData: null,
    cnStatus: null,
    iscnLoading: false,
    cnCustomers: null,
    allCNServices: [],
    selectedCNServices: [],
    cnFooterObj: null,
  },
  reducers: {
    handleCNStatus: (state, { payload }) => {
      state.cnStatus = payload;
    },
    setCNCustomers: (state, { payload }) => {
      state.cnCustomers = payload;
    },
    setCNLoading: (state, { payload }) => {
      state.iscnLoading = payload;
    },
    handleCNPkgServices: (state, { payload }) => {
      console.log({ payload });
      if (payload?.check === 'qty') {
        var newArr = [...state.selectedCNServices];
        newArr[payload?.index].quantity = payload?.value;
        state.selectedCNServices = newArr;
      } else if (payload.check === 'calc') {
        var arr = [...state?.selectedCNServices];
        if (payload?.billType === 'Cash') {
          const { newArr, footerObj } = cnCashItemsCalc(arr, payload?.type);
          state.selectedCNServices = newArr;
          state.cnFooterObj = footerObj;
        }
      }
    },
  },
  extraReducers: {
    ['creditNote/GetCreditNoteInvData/fulfilled']: (state, { payload }) => {
      if (payload?.status === 200) {
        state.creditNoteData = payload?.data?.data;
        state.selectedCNServices = payload?.data?.data?.items;
        state.allCNServices = payload?.data?.data?.items;
      }
    },
    ['creditNote/CreateCreditNote/fulfilled']: (_, { payload }) => {
      if (payload?.status === 200) {
        toast.success(payload?.data?.data?.message);
      }
    },
    ['creditNote/ViewSingleCreditNote/fulfilled']: (state, { payload }) => {
      if (payload?.status === 200) {
        state.creditNoteData = payload?.data?.data;
        state.selectedCNServices = payload?.data?.data?.items;
        state.allCNServices = payload?.data?.data?.items;
      }
    },
    ['creditNote/UpdateDraftCreditNote/fulfilled']: (_, { payload }) => {
      if (payload?.status === 200) {
        toast.success(payload?.data?.data?.message);
      }
    },
  },
});

export const { handleCNStatus, setCNCustomers, setCNLoading, handleCNPkgServices } = CreditNoteSlice.actions;

export default CreditNoteSlice.reducer;
