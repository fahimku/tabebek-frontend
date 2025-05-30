import { toast } from "react-toastify";
import { getFixedAmount, getGrossAmount } from "src/constants/helper";
import { fNumber } from "src/utils/formatNumber";

const { createSlice } = require("@reduxjs/toolkit");

const PurchaseOrderSlice = createSlice({
  name: 'PurchaseOrder',
  initialState: {
    allVendors: [],
    getAllPurchaseOrderData: [],
    productPurchaseOrder: [],
    materialRequestPurchaseOrder: [],
    requestQoutaionPurchaseOrder: [],
    vendorQoutationPurchaseOrder: [],
    productMaterialRequestvendorQoutationData: [],
    updateItemData: [],
    activityLogs: [],
    filtersPurchaseOrder: {
      required_by: '',
      start_date: '',
      end_date: '',
      vendor_id: '',
      business_unit_id: '',
      status: '',
      draft_number: '',
      paid_status: '',
    },
  },
  reducers: {
    handlePurchaseOrderFilters: (state, { payload }) => {
      if (payload?.check === 'CHANGE_VALUE') {
        state.filtersPurchaseOrder[payload?.name] = payload?.value;
      } else if (payload?.check === 'REPLACE_OBJ') {
        state.filtersPurchaseOrder = payload?.value;
      }
    },
    handleAddItemsPurchaseOrder: (state, { payload }) => {
      var arr = [...state.productMaterialRequestvendorQoutationData];
      var item = arr[payload?.index];
      if (payload?.check === 'ADD_PRODUCT') {
        const sIndex = arr.findIndex(
          (item) => item.product_name === payload?.newValue?.product_name && item?.reference_section === 'Product'
        );
        if (sIndex > -1) {
          arr[sIndex].quantity++;
          item.gross_amount = getGrossAmount(arr[sIndex].quantity, item?.price) || 0;
          item.net_before_vat =
            item?.discount_type === '%'
              ? item?.discount === 0 || item?.discount_amount === 0
                ? item?.gross_amount || 0
                : getFixedAmount(item.gross_amount - (item.gross_amount * item.discount) / 100) || 0
              : getFixedAmount(item.gross_amount - item.discount_amount) || 0;
          item.vat_amount = getFixedAmount((item.net_before_vat * item.vat) / 100) || 0;
          item.net_amount = getFixedAmount(item.net_before_vat + item.vat_amount) || 0;
        } else {
          arr.push({
            id: '',
            item_id: payload?.newValue?.id || "",
            product_id: payload?.newValue?.id || "",
            product_name: payload?.newValue?.product_name || "",
            code: `PRDT-${payload?.newValue?.product_code || '-'}` || '-',
            reference_id: '',
            reference_item_id: '',
            reference_section: 'Product',
            unit_of_measure_id: payload?.newValue?.unit_type_information?.id || "",
            target_warehouse_id: '',
            price: payload?.newValue?.price || 0,
            quantity: payload?.newValue?.quantity || 1,
            gross_amount: getGrossAmount(item?.price || 0, item?.quantity) || 0,
            discount: payload?.newValue?.discount || 0,
            discount_amount: payload?.newValue?.discount_amount || 0,
            vat: payload?.newValue?.tax_information?.precentage || 0,
            discount_type: payload?.newValue?.discount_type || '%',
            net_before_vat: fNumber(item?.gross_amount - item?.discount_amount) || 0,
            vat_amount: getFixedAmount((item?.net_before_vat * item?.vat) / 100) || 0,
            tax_id: payload?.newValue?.tax_information?.id || "",
            net_amount: fNumber(item?.net_before_vat + item?.vat_amount) || 0,
            cost_center_id: '',
          });
        }
      } else if (payload?.check === 'ADD_MATERIAL_REQUEST') {
         arr = (payload?.newValue || []).map(item => ({
          ...item,
          row_added_id: payload?.row?.id || ""
        }));

        // const Itemcode = payload?.newValue?.code;
        // const referenceId = payload?.newValue?.id;
        // arr = (payload?.newValue?.items || []).map(item => ({
        //   ...item,
        //   reference_code: Itemcode,
        //   reference_id: referenceId
        // }));
        // payload?.newValue?.items?.map((newItem) => {
        //   const sIndex = arr.findIndex((item) => item?.item_id === newItem?.id);
        //   if (sIndex > -1) {
        //     arr[sIndex].quantity++;
        //     item.gross_amount = getGrossAmount(arr[sIndex].quantity, item?.price) || 0;
        //     item.net_before_vat =
        //       item?.discount_type === '%'
        //         ? item?.discount === 0 || item?.discount_amount === 0
        //           ? item?.gross_amount || 0
        //           : getFixedAmount(item.gross_amount - (item.gross_amount * item.discount) / 100) || 0
        //         : getFixedAmount(item.gross_amount - item.discount_amount) || 0;
        //     item.vat_amount = getFixedAmount((item.net_before_vat * item.vat) / 100) || 0;
        //     item.net_amount = getFixedAmount(item.net_before_vat + item.vat_amount) || 0;
        //   } else {
        //     const vat = newItem?.reference_information?.tax_information?.precentage || 0;
        //     const gross_amount = getGrossAmount(newItem?.price || 0, newItem?.quantity || 1) || 0;
        //     const net_before_vat = fNumber(+gross_amount || 0 - item?.discount_amount || 0) || 0;
        //     const vat_amount = getFixedAmount((+net_before_vat * vat) / 100) || 0;
        //     const net_amount = fNumber(+net_before_vat + +vat_amount) || 0;
        //     arr.push({
        //       id: '',
        //       item_id: newItem?.id || "",
        //       product_id: newItem.reference_information?.id || "",
        //       product_name: newItem.reference_information?.product_name || "",
        //       code: `MR-${newItem?.reference_information?.product_code || '-'}` || "",
        //       reference_id: newItem?.reference_id || "",
        //       reference_item_id: newItem?.id || '',
        //       reference_section: 'Material Request Product',
        //       unit_of_measure_id: newItem?.unit_of_measure_infromation?.id || "",
        //       target_warehouse_id: newItem?.target_warehouse_information?.id || "",
        //       price: newItem?.price || 0,
        //       quantity: newItem?.quantity || 1,
        //       gross_amount,
        //       discount: item?.discount || 0,
        //       discount_amount: item?.discount_amount || 0,
        //       vat,
        //       discount_type: item?.discount_type || '%',
        //       net_before_vat,
        //       vat_amount,
        //       tax_id: newItem?.reference_information?.tax_information?.id || "",
        //       net_amount,
        //       cost_center_id: '',
        //     });
        //   }
        // });
      } else if (payload?.check === 'ADD_REQUEST_FOR_QOUTATION') {
         arr = payload?.newValue || [];
        // const Itemcode = payload?.newValue?.code;
        // const referenceId = payload?.newValue?.id;
        // arr = (payload?.newValue?.items || []).map(item => ({
        //   ...item,
        //   reference_code: Itemcode,
        //   reference_id: referenceId
        // }));
        // console.log(payload?.newValue);
        // payload?.newValue?.items.forEach((newItem) => {
        //   const sIndex = arr.findIndex((item) => item?.item_id === newItem?.id);
        //   if (sIndex > -1) {
        //     arr[sIndex].quantity++;
        //     item.gross_amount = getGrossAmount(arr[sIndex].quantity, item?.price) || 0;
        //     item.net_before_vat =
        //       item?.discount_type === '%'
        //         ? item?.discount === 0 || item?.discount_amount === 0
        //           ? item?.gross_amount || 0
        //           : getFixedAmount(item.gross_amount - (item.gross_amount * item.discount) / 100) || 0
        //         : getFixedAmount(item.gross_amount - item.discount_amount) || 0;
        //     item.vat_amount = getFixedAmount((item.net_before_vat * item.vat) / 100) || 0;
        //     item.net_amount = getFixedAmount(item.net_before_vat + item.vat_amount) || 0;
        //   } else {
        //     const price = newItem?.product_information?.items?.price || newItem?.price || 0;
        //     const quantity =
        //       newItem?.product_information?.items?.quantity || newItem?.quantity || 1;
        //     const gross_amount = getGrossAmount(price, quantity) || 0;
        //     const vat =
        //       newItem?.product_information?.items?.reference_information?.tax_information?.precentage ||
        //       newItem?.product_information?.tax_information?.precentage ||
        //       0;
        //     const net_before_vat = fNumber(+gross_amount - +item?.discount_amount || 0);
        //     const vat_amount = getFixedAmount((+net_before_vat * +vat) / 100);
        //     const net_amount = fNumber(+net_before_vat + +vat_amount) || 0;
        //     arr.push({
        //       id: '',
        //       item_id: newItem?.id || '',
        //       product_id: newItem?.product_id || '',
        //       product_name:
        //         newItem?.product_information?.items?.reference_information?.product_name ||
        //         newItem?.product_information?.product_name ||
        //         '',
        //       code:
        //         `RFQ-${newItem?.product_information?.items?.reference_information?.product_code || newItem?.product_information?.product_code || '-'}` ||
        //         '',
        //       reference_id: newItem?.product_information?.items?.reference_id || '',
        //       reference_item_id: newItem?.product_information?.items?.id || '',
        //       reference_section: 'Request For Quotation',
        //       unit_of_measure_id:
        //         newItem?.product_information?.items?.unit_of_measure_infromation?.id ||
        //         newItem?.product_information?.unit_of_measure_infromation?.id ||
        //         '',
        //       target_warehouse_id:
        //         newItem?.product_information?.items?.target_warehouse_information?.id ||
        //         newItem?.product_information?.target_warehouse_information?.id ||
        //         '',
        //       price,
        //       quantity,
        //       gross_amount,
        //       discount: newItem.discount || 0,
        //       discount_amount: newItem.discount_amount || 0,
        //       vat,
        //       discount_type: newItem.discount_type || '%',
        //       net_before_vat,
        //       vat_amount,
        //       tax_id:
        //         newItem?.product_information?.items?.reference_information?.tax_information?.id ||
        //         newItem?.product_information?.tax_information?.id ||
        //         '',
        //       net_amount,
        //       cost_center_id: '',
        //     });
        //   }
        // });
      } else if (payload?.check === 'ADD_VENDOR_QOUTATION') {
         arr = (payload?.newValue || []).map(item => ({
          ...item,
          row_added_id: payload?.row?.id || ""
        }));

        // const Itemcode = payload?.newValue?.code;
        // const referenceId = payload?.newValue?.id;
        // arr = (payload?.newValue?.items || []).map(item => ({
        //   ...item,
        //   reference_code: Itemcode,
        //   reference_id: referenceId
        // }));
        // payload?.newValue?.items.forEach((newItem) => {
        //   const sIndex = arr.findIndex((item) => item?.item_id === newItem?.id);
        //   if (sIndex > -1) {
        //     arr[sIndex].quantity++;
        //     item.gross_amount = getGrossAmount(arr[sIndex].quantity, item?.price) || "";
        //     item.net_before_vat =
        //       item?.discount_type === '%'
        //         ? item?.discount === 0 || item?.discount_amount === 0
        //           ? item?.gross_amount || ""
        //           : getFixedAmount(item.gross_amount - (item.gross_amount * item.discount) / 100) || ""
        //         : getFixedAmount(item.gross_amount - item.discount_amount) || "";
        //     item.vat_amount = getFixedAmount((item.net_before_vat * item.vat) / 100) || "";
        //     item.net_amount = getFixedAmount(item.net_before_vat + item.vat_amount) || "";
        //   } else {
        //     arr.push({
        //       id: '',
        //       item_id: newItem?.id || '',
        //       product_id: newItem?.product_id || '',
        //       product_name: newItem?.product_information?.product_name || '',
        //       code: `QUO-${newItem?.product_information?.product_code || ''}`,
        //       reference_id: newItem?.reference_id || '',
        //       reference_item_id: newItem?.reference_item_id || '',
        //       reference_section: 'Vendor Quotation',
        //       unit_of_measure_id: newItem?.unit_of_measure_infromation?.id || '',
        //       target_warehouse_id: newItem?.target_warehouse_information?.id || '',
        //       price: newItem?.price || 0,
        //       quantity: newItem?.quantity || 1,
        //       gross_amount: newItem?.gross_amount || 0,
        //       discount: newItem.discount || 0,
        //       discount_amount: newItem.discount_amount || 0,
        //       vat: newItem?.vat || 0,
        //       discount_type: newItem.discount_type || '%',
        //       net_before_vat: newItem?.net_before_vat || 0,
        //       vat_amount: newItem?.vat_amount || 0,
        //       tax_id: newItem?.tax_id || '',
        //       net_amount: newItem?.net_amount || 0,
        //       cost_center_id: '',
        //     });
        //   }
        // });
      } else if (payload?.check === 'QTY') {
        arr[payload.index].quantity = payload?.newValue;
        item.gross_amount = getGrossAmount(payload?.newValue, item?.price);
        item.net_before_vat =
          item?.discount_type === '%'
            ? item?.discount === 0 || item?.discount_amount === 0
              ? item?.gross_amount
              : getFixedAmount(item.gross_amount - (item.gross_amount * item.discount) / 100)
            : getFixedAmount(item.gross_amount - item.discount_amount);
        item.vat_amount = getFixedAmount((item.net_before_vat * item.vat) / 100);
        item.net_amount = getFixedAmount(item.net_before_vat + item.vat_amount);
      } else if (payload?.check === 'PRICE') {
        item.price = payload?.newValue;
        item.gross_amount = getGrossAmount(payload?.newValue, item?.quantity);
        item.net_before_vat =
          item?.discount_type === '%'
            ? item.discount === 0 || item?.discount_amount === 0
              ? item.gross_amount
              : getFixedAmount((item.gross_amount * item.discount || 1) / 100)
            : getFixedAmount(item.gross_amount - item.discount_amount);
        item.vat_amount = getFixedAmount((item.net_before_vat * item.vat) / 100);
        item.net_amount = getFixedAmount(item.net_before_vat + item.vat_amount);
      } else if (payload?.check === 'DISC_TYPE') {
        item.discount_type = payload?.newValue;
      } else if (payload?.check === 'DISC_AMT') {
        if (item?.discount_type === '%') {
          if (payload?.newValue > 100) {
            item.discount = 100;
            item.discount_amount = item.gross_amount;
            item.net_before_vat = getFixedAmount(item.gross_amount - (item.gross_amount * payload?.newValue) / 100);
            item.vat_amount = getFixedAmount((item.net_before_vat * item.vat) / 100);
            item.net_amount = getFixedAmount(item.net_before_vat + item.vat_amount);
          } else {
            item.discount = payload?.newValue;
            item.discount_amount = (item.gross_amount * payload?.newValue) / 100;
            item.net_before_vat = getFixedAmount(item.gross_amount - (item.gross_amount * payload?.newValue) / 100);
            item.vat_amount = getFixedAmount((item.net_before_vat * item.vat) / 100);
            item.net_amount = getFixedAmount(item.net_before_vat + item.vat_amount);
          }
        } else {
          if (payload?.newValue > item.gross_amount) {
            item.discount_amount = item.gross_amount;
            item.discount = 100;
            item.net_before_vat = getFixedAmount(item.gross_amount - item?.discount_amount);
            item.vat_amount = getFixedAmount((item.net_before_vat * item.vat) / 100);
            item.net_amount = getFixedAmount(+item.net_before_vat + +item.vat_amount);
          } else {
            item.discount_amount = payload?.newValue;
            item.discount = (+payload?.newValue / +item.gross_amount) * 100;
            item.net_before_vat = getFixedAmount(item.gross_amount - item?.discount_amount);
            item.vat_amount = getFixedAmount((item.net_before_vat * item.vat) / 100);
            item.net_amount = getFixedAmount(+item.net_before_vat + +item.vat_amount);
          }
        }
      }
      state.productMaterialRequestvendorQoutationData = arr;
    },
    clearItemsPurchaseOrder: (state, _) => {
      state.productMaterialRequestvendorQoutationData = [];
      state.updateItemData = [];
    },
    handlePurchaseOrderActivityLogs: (state, { payload }) => {
      const arr = [...state.activityLogs];
      if (payload?.check === 'addUpdate') {
        const addOrReplace = (arr, newObj) => [...arr.filter((o) => o.id !== newObj.id), { ...newObj }];
        state.activityLogs = addOrReplace(arr, payload);
      } else {
        state.activityLogs = [];
      }
    },
    removePurchaseOrdersItems: (state, { payload }) => {
      state.productMaterialRequestvendorQoutationData = state.productMaterialRequestvendorQoutationData.filter(
        (item) => item.item_id !== payload
      );
    },
  },
  extraReducers: {
    ['purchaseOrder/GetAllVendors/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.allVendors = data?.data;
      }
    },
    ['purchaseOrder/GetAllPurchaseOrder/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.getAllPurchaseOrderData = data?.data;
      }
    },
    ['purchaseOrder/GetProductsPurchaseOrder/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.productPurchaseOrder = data;
      }
    },
    ['purchaseOrder/GetMaterialRequestPurchaseOrder/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.materialRequestPurchaseOrder = data;
      }
    },
    ['purchaseOrder/GetRequestForQoutationPurchaseOrder/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.requestQoutaionPurchaseOrder = data;
      }
    },
    ['purchaseOrder/GetVendorQoutationPurchaseOrder/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.vendorQoutationPurchaseOrder = data;
      }
    },
    ['purchaseOrder/AddPurchaseOrder/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['purchaseOrder/ViewPurchaseOrder/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        // state.updateItemData = data?.data;
        // state.productMaterialRequestvendorQoutationData = [
        //   ...data?.data?.items?.map((item) => ({
        //     id: item?.id || '',
        //     item_id: item?.id || '',
        //     product_id: item?.product_id || '',
        //     product_name: item?.product_information?.product_name || '-',
        //     code: item?.product_information?.product_code || '',
        //     reference_id: item?.reference_id || '',
        //     reference_item_id: item?.reference_item_id || '',
        //     reference_section: item?.reference_section || '',
        //     unit_of_measure_id: item?.unit_of_measure_infromation?.id || '',
        //     target_warehouse_id: item?.target_warehouse_information?.id || '',
        //     price: item?.price || 0,
        //     quantity: item.quantity || 1,
        //     gross_amount: item?.gross_amount || 0,
        //     discount: item?.discount || 0,
        //     discount_amount: item.discount_amount || 0,
        //     vat: item?.vat || 0,
        //     discount_type: item.discount_type || '%',
        //     net_before_vat: item.net_before_vat || 0,
        //     vat_amount: item?.vat_amount || 0,
        //     tax_id: item?.tax_id || 0,
        //     net_amount: item?.net_amount || 0,
        //     advance_amount: 0,
        //     receipt_amount: 0,
        //     paid_amount: 0,
        //     pending_amount: item?.net_amount || 0,
        //     paid_status: 'Unpaid',
        //     cost_center_id: '',
        //   })),
        // ];
      }
    },
    ['purchaseOrder/UpdatePurchaseOrder/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['purchaseOrder/CloseOnHoldStatusPurchaseOrder/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['purchaseOrder/ReopenStatusPurchaseOrder/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['purchaseOrder/CancelStatusPurchaseOrder/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
  },
});

export const {
  handlePurchaseOrderFilters,
  handleAddItemsPurchaseOrder,
  clearItemsPurchaseOrder,
  handlePurchaseOrderActivityLogs,
  removePurchaseOrdersItems,
} = PurchaseOrderSlice.actions;

export default PurchaseOrderSlice.reducer;