import { createSlice, current } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import { cnCashItemsCalc, cnInsItemsCalc } from '../utils';
import { roundToTwo } from 'src/utils/formatNumber';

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
        } else if (payload?.billType === 'Insurance') {
          const { newArr, footerObj } = cnInsItemsCalc(
            arr,
            payload?.type,
            payload?.co_ins_max,
            payload?.co_ins_patient_share
          );
          state.selectedCNServices = newArr;
          state.cnFooterObj = footerObj;
        }
      } else if (payload.check === 'list') {
        state.selectedCNServices = payload?.newList;
        state.cnFooterObj = payload?.newObj;
      }
    },
  },
  extraReducers: {
    ['creditNote/GetCreditNoteInvData/fulfilled']: (state, { payload }) => {
      if (payload?.status === 200) {
        var dataObj = payload?.data?.data;

        state.creditNoteData = dataObj;
        var list = dataObj?.items?.map((e) => {
          const remainingQty = parseInt(e?.actual_quantity || 0) - parseInt(e?.credit_note_qty || 0);
          let discAmt = parseFloat(e?.discount_amount || '0');
          let itemDiscamt = (discAmt / remainingQty || 0).toFixed(6);
          return {
            ...e,
            quantity: remainingQty,
            remaining_qty: remainingQty,
            item_disc_amt: itemDiscamt,
          };
        });
        state.selectedCNServices = list;
        state.allCNServices = list;
      }
    },
    ['creditNote/CreateCreditNote/fulfilled']: (_, { payload }) => {
      if (payload?.status === 200) {
        toast.success(payload?.data?.data?.message);
      }
    },
    ['creditNote/ViewSingleCreditNote/fulfilled']: (state, { payload }) => {
      if (payload?.status === 200) {
        var dataObj = payload?.data?.data;

        state.creditNoteData = dataObj;
        var list = dataObj?.items?.map((e) => {
          const remainingQty = parseInt(e?.actual_quantity || 0) - parseInt(e?.credit_note_qty || 0);
          let discAmt = parseFloat(e?.discount_amount || 0);
          let itemDiscamt = (discAmt / e?.quantity || 0).toFixed(6);
          return {
            ...e,
            quantity: e?.quantity,
            remaining_qty: remainingQty,
            item_disc_amt: itemDiscamt,
          };
        });
        state.selectedCNServices = list;
        state.allCNServices = list;
      }
    },
    ['creditNote/UpdateDraftCreditNote/fulfilled']: (_, { payload }) => {
      if (payload?.status === 200) {
        toast.success(payload?.data?.data?.message);
      }
    },
    ['creditNote/ApproveDraftCreditNote/fulfilled']: (_, { payload }) => {
      if (payload?.status === 200) {
        toast.success(payload?.data?.data?.message);
      }
    },
    ['creditNote/ViewApprovedCreditNote/fulfilled']: (state, { payload }) => {
      if (payload?.status === 200) {
        var dataObj = payload?.data?.data;
        state.creditNoteData = dataObj;
        // var list = dataObj?.services?.map((e) => {
        //   let discAmt = parseFloat(e?.discount_amount || 0);
        //   let itemDiscamt = (discAmt / e?.quantity || 0).toFixed(6);
        //   return {
        //     ...e,
        //     quantity: e?.quantity,
        //     item_disc_amt: itemDiscamt,
        //   };
        // });
        state.selectedCNServices = dataObj?.services;
        state.allCNServices = dataObj?.services;

        state.cnFooterObj = {
          gross_amount: dataObj?.gross_amount,
          discount_amount: dataObj?.discount_amount,
          before_vat: dataObj?.net_before_vat,
          vat: dataObj?.tax,
          citizen_vat_exemption: dataObj?.cash_invoice_information?.citizen_vat_exemption,
          net_amount: dataObj?.cash_invoice_information?.net_amount,
        };
      }
    },
  },
});

export const { handleCNStatus, setCNCustomers, setCNLoading, handleCNPkgServices } = CreditNoteSlice.actions;

export default CreditNoteSlice.reducer;

// ['creditNote/GetCreditNoteInvData/fulfilled']: (state, { payload }) => {
//   if (payload?.status === 200) {
//     var dataObj = payload?.data?.data;
//     var cashRAmt = parseFloat(dataObj?.cash_invoice_information?.receipt_amount || 0);
//     var creditNoteRAmt = parseFloat(dataObj?.credit_note_calculation?.receipt_amount || 0);
//     var receiptAmount = cashRAmt - creditNoteRAmt;

//     var cashAdvanceAmt = parseFloat(dataObj?.cash_invoice_information?.credit_applied || 0);
//     var creditNoteAdvanceAmt = parseFloat(dataObj?.credit_note_calculation?.credit_applied || 0);
//     var creditApplied = cashAdvanceAmt - creditNoteAdvanceAmt;

//     var cashPendingAmt = parseFloat(dataObj?.cash_invoice_information?.pending_amount || 0);
//     var creditNotePendingAmt = parseFloat(dataObj?.credit_note_calculation?.pending_amount || 0);
//     var pendingAmount = cashPendingAmt - creditNotePendingAmt;

//     state.creditNoteData = {
//       ...dataObj,
//       cash_invoice_information: {
//         ...dataObj?.cash_invoice_information,
//         receipt_amount: receiptAmount,
//         credit_applied: creditApplied,
//         pending_amount: pendingAmount,
//       },
//     };
//     var list = dataObj?.items?.map((e) => {
//       const remainingQty = parseInt(e?.actual_quantity || 0) - parseInt(e?.credit_note_qty || 0);
//       let discAmt = parseFloat(e?.discount_amount || '0');
//       let itemDiscamt = (discAmt / remainingQty || 0).toFixed(6);
//       return {
//         ...e,
//         quantity: remainingQty,
//         remaining_qty: remainingQty,
//         item_disc_amt: itemDiscamt,
//       };
//     });
//     state.selectedCNServices = list;
//     state.allCNServices = list;
//   }
// },
