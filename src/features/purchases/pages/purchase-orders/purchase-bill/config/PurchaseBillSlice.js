import { createSlice } from "@reduxjs/toolkit";

const PurchaseBillSlice = createSlice({
  name: 'purchaseBill',
    initialState: {
      purchaseOrderBill:[]
    },
    reducers: {},
    extraReducers: {
        ['purchaseBill/GetPurchaseBillFromPurchaseOrder/fulfilled']: (state, { payload: { status, data } }) => {
            if (status === 200) {
                console.log(data?.data)
                state.purchaseOrderBill = data?.data;
            }
        }
    }
});

export default PurchaseBillSlice.reducer;