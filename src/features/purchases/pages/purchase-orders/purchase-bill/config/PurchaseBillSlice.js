import { createSlice } from "@reduxjs/toolkit";
import { getFixedAmount, getGrossAmount } from "src/constants/helper";

const PurchaseBillSlice = createSlice({
  name: 'purchaseBill',
  initialState: {
    purchaseOrderBill: [],
    purchaseOrderBillItems: [],
  },
    reducers: {
        handleUpdateQuantity: (state, { payload }) => {
            var arr = [...state.purchaseOrderBillItems];
            const item = arr[payload?.index];
            if (payload?.check === "QTY") {
                if (payload?.newValue < 1) {
                    item.quantity = 1;
                    item.gross_amount = getGrossAmount(item?.price, 1);
                    item.net_before_vat =
                      item?.discount_type === '%'
                        ? item?.discount === 0 || item?.discount_amount === 0
                          ? item?.gross_amount
                          : getFixedAmount(item.gross_amount - (item.gross_amount * item.discount) / 100)
                        : getFixedAmount(item.gross_amount - item.discount_amount);
                    item.vat_amount = getFixedAmount((item.net_before_vat * item.vat) / 100);
                    item.net_amount = getFixedAmount(item.net_before_vat + item.vat_amount);
                    item.pending_amount = getFixedAmount(item.net_before_vat + item.vat_amount);
                } else if (payload?.newValue > item?.remaining_inv_qty) {
                    item.quantity = item?.remaining_inv_qty;
                    item.gross_amount = getGrossAmount(item?.price, item?.remaining_inv_qty);
                    item.net_before_vat =
                      item?.discount_type === '%'
                        ? item?.discount === 0 || item?.discount_amount === 0
                          ? item?.gross_amount
                          : getFixedAmount(item.gross_amount - (item.gross_amount * item.discount) / 100)
                        : getFixedAmount(item.gross_amount - item.discount_amount);
                    item.vat_amount = getFixedAmount((item.net_before_vat * item.vat) / 100);
                    item.net_amount = getFixedAmount(item.net_before_vat + item.vat_amount);
                    item.pending_amount = getFixedAmount(item.net_before_vat + item.vat_amount);
                } else {
                    item.quantity = payload?.newValue;
                    item.gross_amount = getGrossAmount(item?.price, payload?.newValue);
                    item.net_before_vat =
                      item?.discount_type === '%'
                        ? item?.discount === 0 || item?.discount_amount === 0
                          ? item?.gross_amount
                          : getFixedAmount(item.gross_amount - (item.gross_amount * item.discount) / 100)
                        : getFixedAmount(item.gross_amount - item.discount_amount);
                    item.vat_amount = getFixedAmount((item.net_before_vat * item.vat) / 100);
                    item.net_amount = getFixedAmount(item.net_before_vat + item.vat_amount);
                    item.pending_amount = getFixedAmount(item.net_before_vat + item.vat_amount);
                }
                
            }
            state.purchaseOrderBillItems = arr;
      }
  },
  extraReducers: {
    ['purchaseBill/GetPurchaseBillFromPurchaseOrder/fulfilled']: (state, { payload }) => {
      if (payload?.status === 200) {
        const billData = payload?.data?.data || {};
        const items = payload?.data?.data?.items || [];

        state.purchaseOrderBill = billData;
        state.purchaseOrderBillItems = items.map((item) => ({
          id: "",
          product_id: Number(item?.product_id || 0),
          reference_id: String(item?.purchase_order_id || ''),
            reference_item_id: String(item?.id || ''),
          product_code:item?.product_information?.product_code || "",
          reference_section: 'Purchase Order',
          name: item?.product_information?.product_name || '',
          other_name: item?.product_information?.other_name || '',
          unit_of_measure_id: Number(item?.unit_of_measure_id || 0),
            target_warehouse_id: String(item?.target_warehouse_id || ''),
          remaining_inv_qty:item?.remaining_inv_qty || 0 ,
          price: Number(item?.price || 0),
          quantity: Number(item?.quantity || 0),
          gross_amount: Number(item?.gross_amount || 0),
          discount: Number(item?.discount || 0),
          discount_amount: Number(item?.discount_amount || 0),
          discount_type: item?.discount_type || '%',
          net_before_vat: Number(item?.net_before_vat || 0),
          vat: Number(item?.vat || 0),
          vat_amount: Number(item?.vat_amount || 0),
          tax_id: String(item?.tax_id || ''),
          net_amount: Number(item?.net_amount || 0),
          cost_center_id: String(item?.cost_center_id || ''),
        }));
      }

    },
  },
});

export const { handleUpdateQuantity } = PurchaseBillSlice.actions;

export default PurchaseBillSlice.reducer;