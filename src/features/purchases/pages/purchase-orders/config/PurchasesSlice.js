import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const PurchasesSlice = createSlice({
  name: 'products',
  initialState: {
    purchaseOrdersList: [],
    purchaseVendorsList: [],
    purchaseProductsList:[]
  },
  reducers: {
    handleVariantTable: (state, { payload }) => {},
  },
  extraReducers: {
    ['purchases/GetPurchaseOrders/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.purchaseOrdersList = data;
      }
    },
    ['purchases/SearchPurchaseVendors/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.purchaseVendorsList = data;
      }
    },
    ['purchases/SearchPurchaseProducts/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.purchaseProductsList = data;
      }
    },
  },
});

export const { handleVariantTable } = PurchasesSlice.actions;

export default PurchasesSlice.reducer;
