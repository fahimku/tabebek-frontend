import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import { getFixedAmount, getGrossAmount } from 'src/constants/helper';

const PurchaseReceiptSlice = createSlice({
  name: 'purchaseReceipt',
  initialState: {
    purchaseOrderReceipt: [],
    purchaseOrderReceiptItems: [],
    allPurchaseReceipt: [],
    viewPurchaseReceipt: [],
    activityLogs: [],
    purchaseReceiptOrderItemList:[],
    purchaseBillItemList: [],
    filtersPurchaseReceipt: {
      business_unit_id: '',
      paid_status: '',
      start_date: '',
      end_date: '',
      vendor_id: '',
      status: '',
      draft_number: '',
    },
  },
  reducers: {
    handleUpdateQuantity: (state, { payload }) => {
      var arr = [...state.purchaseOrderReceiptItems];
      const item = arr[payload?.index];
      if (payload?.check === 'QTY') {
        if (+payload?.newValue < 1) {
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
        } else if (+payload?.newValue > +item?.remaining_inv_qty) {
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
      state.purchaseOrderReceiptItems = arr;
    },
    clearItems: (state, _) => {
      state.purchaseOrderReceipt = [];
      state.purchaseOrderReceiptItems = [];
      state.viewPurchaseReceipt = [];
    },

    handlePurchaseReceiptFilters: (state, { payload }) => {
      if (payload?.check === 'CHANGE_VALUE') {
        state.filtersPurchaseReceipt[payload?.name] = payload?.value;
      } else if (payload?.check === 'REPLACE_OBJ') {
        state.filtersPurchaseReceipt = payload?.value;
      }
    },
    handlePurchaseReceiptActivityLogs: (state, { payload }) => {
      const arr = [...state.activityLogs];
      if (payload?.check === 'addUpdate') {
        const addOrReplace = (arr, newObj) => [...arr.filter((o) => o.id !== newObj.id), { ...newObj }];
        state.activityLogs = addOrReplace(arr, payload);
      } else {
        state.activityLogs = [];
      }
    },
  },
  extraReducers: {
    ['purchaseReceipt/GetPurchaseReceiptFromPurchaseOrder/fulfilled']: (state, { payload }) => {
      if (payload?.status === 200) {
        const billData = payload?.data?.data || {};
        const items = payload?.data?.data?.items || [];
        state.purchaseOrderReceipt = billData;
        state.purchaseOrderReceiptItems = items;
        // state.purchaseOrderReceiptItems = items.map((item) => ({
        //   id: '',
        //   product_id: item?.product_id || 0,
        //   reference_id: item?.purchase_order_id || '',
        //   reference_item_id: item?.id || '',
        //   product_code: item?.product_information?.product_code || '',
        //   reference_section: 'Purchase Order',
        //   code: item?.code,
        //   name: item?.product_information?.product_name || '',
        //   other_name: item?.product_information?.other_name || '',
        //   unit_of_measure_id: item?.unit_of_measure_id || "",
        //   target_warehouse_id: item?.target_warehouse_id || '',
        //   remaining_inv_qty: item?.remaining_inv_qty || 0,
        //   price: item?.price || 0,
        //   quantity: item?.quantity || 0,
        //   gross_amount: item?.gross_amount || 0,
        //   discount: item?.discount || 0,
        //   discount_amount: item?.discount_amount || 0,
        //   discount_type: item?.discount_type || '%',
        //   net_before_vat: item?.net_before_vat || 0,
        //   vat: item?.vat || 0,
        //   vat_amount: item?.vat_amount || 0,
        //   tax_id: item?.tax_id || '',
        //   net_amount: item?.net_amount || 0,
        //   cost_center_id: '',
        // }));
      }
    },
    ['purchaseReceipt/ViewPurchaseReceiptFromPurchaseOrder/fulfilled']: (state, { payload }) => {
      if (payload?.status === 200) {
        const billData = payload?.data?.data || {};
        const items = payload?.data?.data?.items || [];
        state.purchaseOrderReceipt = billData;
        state.purchaseOrderReceiptItems = items;
      }
    },
    ['purchaseReceipt/AddPurchaseReceiptOrder/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['purchaseReceipt/GetAllPurchaseReceipt/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.allPurchaseReceipt = data;
      }
    },
    ['purchaseReceipt/ViewPurchaseReceipt/fulfilled']: (state, { payload }) => {
      if (payload?.status === 200) {
        const billData = payload?.data?.data || {};
        const items = payload?.data?.data?.items || [];
        state.viewPurchaseReceipt = billData;
        // state.purchaseOrderReceiptItems = items.map((item) => ({
        //   id: item?.id || '',
        //   product_id: item?.product_id || '',
        //   reference_id: item?.reference_id || '',
        //   reference_item_id: item?.reference_item_id || '',
        //   reference_section: 'Purchase Order',
        //   name: item?.name || '',
        //   product_code: item?.product_information?.product_code,
        //   other_name: item?.other_name || '',
        //   unit_of_measure_id: item?.unit_of_measure_id || "",
        //   target_warehouse_id: item?.target_warehouse_id || '',
        //   price: item?.price || 0,
        //   quantity: item?.quantity || 1,
        //   gross_amount: item?.gross_amount || 0,
        //   discount: item?.discount || 0,
        //   remaining_inv_qty: item?.remaining_inv_qty || 0,
        //   discount_amount: item?.discount_amount || 0,
        //   discount_type: item?.discount_type || '%',
        //   net_before_vat: item?.net_before_vat || 0,
        //   vat: item?.vat || 0,
        //   vat_amount: item?.vat_amount,
        //   tax_id: item?.tax_id || 0,
        //   net_amount: item?.net_amount || 0,
        //   cost_center_id: '',
        // }));
      }
    },
    ['purchaseReceipt/UpdatePurchaseReceipt/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['purchaseReceipt/ApprovePurchaseReceipt/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['purchaseReceipt/GetItemPurchaseReceipt/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.purchaseReceiptOrderItemList = data;
      }
    },
    ['purchaseReceipt/GetItemPurchaseBill/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.purchaseBillItemList = data;
      }
    },
    ['purchaseReceipt/ViewPurchaseBillFromPurchaseOrder/fulfilled']: (state, { payload }) => {
      if (payload?.status === 200) {
        const billData = payload?.data?.data || {};
        const items = payload?.data?.data?.items || [];
        state.purchaseOrderReceipt = billData;
        state.purchaseOrderReceiptItems = items;
      }
    },
  },
});

export const { handleUpdateQuantity, clearItems, handlePurchaseReceiptFilters, handlePurchaseReceiptActivityLogs } =
  PurchaseReceiptSlice.actions;

export default PurchaseReceiptSlice.reducer;
