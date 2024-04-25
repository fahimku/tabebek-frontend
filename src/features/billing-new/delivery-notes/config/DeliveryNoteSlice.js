import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import { getDiscountAmount, getGrossAmount } from 'src/constants/helper';

const DeliveryNoteSlice = createSlice({
  name: 'deliverynote',
  initialState: {
    deliveryNoteList: [],
    singleSOForDelivery: null,
    singleDeliveryNoteObj: null,
    deliveryNoteServices: [],
    deliveryNoteStatus: false,
  },
  reducers: {
    handleDeliveryNoteStatus: (state, { payload }) => {
      state.deliveryNoteStatus = payload;
    },
    handleDeliveryNoteServiceTable: (state, { payload }) => {
      var copyArr = [...state.deliveryNoteServices];
      if (payload?.check === 'changQty') {
        var selectedItem = payload.item;
        var grossAmt = getGrossAmount(payload.newValue, selectedItem?.price);
        var discAmt = getDiscountAmount(
          Number(selectedItem?.discount || 0),
          Number(payload.newValue),
          Number(selectedItem?.price || 0)
        );
        var netBeforeVat = grossAmt - discAmt;
        var vatAmount = selectedItem?.vat / selectedItem?.actual_quantity;
        var isExemption = selectedItem?.vat_exemption > 0 ? 0 : vatAmount;
        var netAmt = netBeforeVat + isExemption;
        // console.log({
        //   selectedItem,
        //   grossAmt,
        //   discAmt,
        //   netBeforeVat,
        //   vatAmt,
        //   netAmt,
        // });
        copyArr[payload.index].quantity = payload.newValue;
        copyArr[payload.index].net_amount = netAmt;
        state.deliveryNoteServices = copyArr;
      } else {
        state.deliveryNoteServices = [];
      }
    },
    handleDeliveryNoteReset: (state, { payload }) => {
      state.deliveryNoteServices = [];
      state.singleDeliveryNoteObj = null;
      state.singleSOForDelivery = null;
    },
  },
  extraReducers: {
    ['deliverynote/GetDeliveryNotes/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.deliveryNoteList = data;
      }
    },
    ['deliverynote/GetSingleDeliveryNote/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleDeliveryNoteObj = data?.data;

        state.singleSOForDelivery = data?.data;
        state.deliveryNoteServices = data?.data?.bill_services
          ?.filter((f) => Number(f?.quantity) !== 0)
          ?.map((i) => {
            var dQty = Number(i?.delivery_note_quantity || 0);
            var cQty = Number(i?.credit_note_quantity || 0);
            var isDeliver = dQty > cQty ? dQty - cQty : 0;
            if (isDeliver !== Number(i?.quantity)) {
              var qtyValue = i?.delivery_item?.quantity;
              var grossAmt = getGrossAmount(qtyValue, i?.price);
              var discAmt = getDiscountAmount(Number(i?.discount || 0), qtyValue, Number(i?.price || 0));
              var netBeforeVat = grossAmt - discAmt;
              var vatAmount = i?.vat / i?.actual_quantity;
              var isExemption = i?.vat_exemption > 0 ? 0 : vatAmount;
              var netAmt = netBeforeVat + isExemption;
              // console.log({
              //   grossAmt,
              //   discAmt,
              //   netBeforeVat,
              //   vatAmount,
              //   isExemption,
              //   netAmt,
              // });
              return {
                ...i,
                quantity: qtyValue,
                qtyMain: i?.quantity,
                net_amount: netAmt,
              };
            }
          });
      }
    },
    ['deliverynote/CreateDeliveryNote/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast?.success(data?.message);
      }
    },
    ['deliverynote/UpdateDraftDeliveryNotes/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast?.success(data?.message);
      }
    },
    ['deliverynote/ApproveDraftDeliveryNotes/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast?.success(data?.message);
      }
    },
    ['deliverynote/DeleteDeliveryNote/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast?.success(data?.message);
      }
    },
    ['deliverynote/PrintDeliveryNote/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleSOForDelivery = data?.data;
        state.deliveryNoteServices = data?.data?.bill_services
          ?.filter((f) => Number(f?.quantity) !== 0)
          ?.map((i) => {
            return {
              ...i,
              net_amount: i?.amount,
            };
          });
      }
    },
    ['deliverynote/GetSingleSOForDelivery/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleSOForDelivery = data?.data;
        state.deliveryNoteServices = data?.data?.bill_services?.filter((f) => Number(f?.quantity) !== 0);
      }
    },
    ['deliverynote/GetDeliveryFromAppt/fulfilled']: (state, { payload }) => {
      const { data, status } = payload?.result;
      if (status === 200) {
        state.singleSOForDelivery = data?.data;
        state.deliveryNoteServices = data?.data?.bill_services
          ?.filter((f) => Number(f?.quantity) !== 0)
          ?.map((i) => {
            var dQty = Number(i?.delivery_note_quantity || 0);
            var cQty = Number(i?.credit_note_quantity || 0);
            var isDeliver = dQty > cQty ? dQty - cQty : 0;
            if (isDeliver !== Number(i?.quantity)) {
              var qtyValue = payload?.section === 'My Package' ? i?.quantity : 1;
              var grossAmt = getGrossAmount(qtyValue, i?.price);
              var discAmt = getDiscountAmount(Number(i?.discount || 0), qtyValue, Number(i?.price || 0));
              var netBeforeVat = grossAmt - discAmt;
              var vatAmount = i?.vat / i?.actual_quantity;
              var isExemption = i?.vat_exemption > 0 ? 0 : vatAmount;
              var netAmt = netBeforeVat + isExemption;
              // console.log({
              //   grossAmt,
              //   discAmt,
              //   netBeforeVat,
              //   vatAmount,
              //   isExemption,
              //   netAmt,
              // });
              return {
                ...i,
                quantity: qtyValue,
                qtyMain: i?.quantity,
                net_amount: netAmt,
              };
            }
          });
      }
    },
  },
});

export const { handleDeliveryNoteStatus, handleDeliveryNoteServiceTable, handleDeliveryNoteReset } =
  DeliveryNoteSlice.actions;

export default DeliveryNoteSlice.reducer;
