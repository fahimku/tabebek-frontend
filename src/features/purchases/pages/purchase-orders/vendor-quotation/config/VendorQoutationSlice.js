import { createSlice } from '@reduxjs/toolkit';
import { ar } from 'date-fns/locale';
import { toast } from 'react-toastify';
import { getDiscountAmount, getFixedAmount, getGrossAmount } from 'src/constants/helper';
import { fNumber } from 'src/utils/formatNumber';

const VendorQoutationSlice = createSlice({
  name: 'vendorqoutation',
  initialState: {
    vendorQoutationList: [],
    allVendors: [],
    productVendorQoutation: [],
    materialRequestVendorQoutation: [],
    requestForQoutationVendorQoutation: [],
    productMaterialRequestQoutationVendor: [],
    ViewProductMaterialRequestQoutationVendor: [],
    updatedItem: [],
    activityLogs: [],
    filtersVendorQoutation: {
      valid_till: '',
      start_date: '',
      end_date: '',
      vendor_id: '',
      business_unit_id: '',
      status: '',
      draft_number: '',
    },
  },
  reducers: {
    handleVendorQoutationFilters: (state, { payload }) => {
      if (payload?.check === 'CHANGE_VALUE') {
        state.filtersVendorQoutation[payload?.name] = payload?.value;
      } else if (payload?.check === 'REPLACE_OBJ') {
        state.filtersVendorQoutation = payload?.value;
      }
    },
    handleAddProductVendorQoutation: (state, { payload }) => {
      var arr = [...state.productMaterialRequestQoutationVendor];
      var item = arr[payload?.index];
      if (payload?.check === 'ADD_PRODUCT') {
        const sIndex = arr.findIndex((item) => item.product_name === payload?.newValue?.product_name);
        if (sIndex > -1) {
          arr[sIndex].quantity++;
          item.gross_amount = getGrossAmount(arr[sIndex].quantity, item?.price);
          item.net_before_vat =
            item?.discount_type === '%'
              ? item?.discount === 0 || item?.discount_amount === 0
                ? item?.gross_amount
                : getFixedAmount(item.gross_amount - (item.gross_amount * item.discount) / 100)
              : getFixedAmount(item.gross_amount - item.discount_amount);
          item.vat_amount = getFixedAmount((item.net_before_vat * item.vat) / 100);
          item.net_amount = getFixedAmount(item.net_before_vat + item.vat_amount);
        } else {
          arr.push({
            id: '',
            item_id: payload?.newValue?.id,
            product_id: payload?.newValue?.id,
            product_name: payload?.newValue?.product_name,
            code:payload?.newValue?.product_code || "-",
            reference_id: '',
            reference_item_id: '',
            reference_section: 'Product',
            unit_of_measure_id: payload?.newValue?.unit_type_information?.id,
            target_warehouse_id: '', //!discuss with Rizwan & Bagicha
            price: payload?.newValue?.price || 0,
            quantity: payload?.newValue?.quantity || 1,
            gross_amount: getGrossAmount(item?.price || 0, item?.quantity),
            discount: payload?.newValue?.discount || 0,
            discount_amount: payload?.newValue?.discount_amount || 0,
            vat: payload?.newValue?.tax_information?.precentage || 0,
            discount_type: payload?.newValue?.discount_type || '%',
            net_before_vat: item?.gross_amount ? fNumber(item?.gross_amount - item?.discount_amount): "",
            vat_amount: item?.net_before_vat ? getFixedAmount((item?.net_before_vat * item?.vat) / 100) : "",
            tax_id: payload?.newValue?.tax_information?.id,
            net_amount: item?.net_before_vat ? fNumber(item?.net_before_vat + item?.vat_amount) : "",
            cost_center_id: '',
          });
        }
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
          if (payload?.newValue > payload?.userMaxDisc) {
            toast.warn(`Maximum discount limit on this Item is ${payload?.userMaxDisc}%.`);
          } else {
            item.discount = payload?.newValue;
            item.discount_amount = (item.gross_amount * payload?.newValue) / 100;
            item.net_before_vat = getFixedAmount(item.gross_amount - (item.gross_amount * payload?.newValue) / 100);
            item.vat_amount = getFixedAmount((item.net_before_vat * item.vat) / 100);
            item.net_amount = getFixedAmount(item.net_before_vat + item.vat_amount);
          }
          
        } else {
        if (payload?.newValue > (payload?.userMaxDisc * item?.gross_amount) / 100) {
          toast.warn(`Maximum discount limit on this Item is ${(payload?.userMaxDisc * item.gross_amount) / 100}.`);
        } else {
          item.discount_amount = payload?.newValue;
          item.discount = (+payload?.newValue / +item.gross_amount) * 100;
          item.net_before_vat = getFixedAmount(item.gross_amount - item?.discount_amount);
          item.vat_amount = getFixedAmount((item.net_before_vat * item.vat) / 100);
          item.net_amount = getFixedAmount(+item.net_before_vat + +item.vat_amount);
        }
        
        }
      } else if (payload?.check === 'ADD_MATERIAL_REQUEST') {  
        arr = payload?.newValue || [];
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
        //     item.gross_amount = getGrossAmount(arr[sIndex].quantity, item?.price);
        //     item.net_before_vat =
        //       item?.discount_type === '%'
        //         ? item?.discount === 0 || item?.discount_amount === 0
        //           ? item?.gross_amount
        //           : getFixedAmount(item.gross_amount - (item.gross_amount * item.discount) / 100)
        //         : getFixedAmount(item.gross_amount - item.discount_amount);
        //     item.vat_amount = getFixedAmount((item.net_before_vat * item.vat) / 100);
        //     item.net_amount = getFixedAmount(item.net_before_vat + item.vat_amount);
        //   } else {
        //     const vat = newItem?.reference_information?.tax_information?.precentage;
        //     const gross_amount = getGrossAmount(newItem?.price || 0, newItem?.quantity || 1);
        //     const net_before_vat = fNumber(+gross_amount || 0 - item?.discount_amount || 0);
        //     const vat_amount = getFixedAmount((+net_before_vat * vat) / 100);
        //     const net_amount = fNumber(+net_before_vat  + +vat_amount );
        //     arr.push({
        //       id: '',
        //       item_id: newItem?.id,
        //       product_id: newItem.reference_information?.id,
        //       product_name: newItem.reference_information?.product_name,
        //       code:newItem?.reference_information?.product_code,
        //       reference_id: newItem?.reference_id,
        //       reference_item_id: newItem?.id || '',
        //       reference_section: 'Material Request Product',
        //       unit_of_measure_id: newItem?.unit_of_measure_infromation?.id,
        //       target_warehouse_id: newItem?.target_warehouse_information?.id,
        //       price: newItem?.price || 0,
        //       quantity: newItem?.quantity || 1,
        //       gross_amount,
        //       discount: item?.discount || 0,
        //       discount_amount: item?.discount_amount || 0,
        //       vat,
        //       discount_type: item?.discount_type || '%',
        //       net_before_vat,
        //       vat_amount,
        //       tax_id: newItem?.reference_information?.tax_information?.id,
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
        // payload?.newValue?.items.forEach((newItem) => {
        //   const sIndex = arr.findIndex((item) => item?.item_id === newItem?.id);
        //   if (sIndex > -1) {
        //     arr[sIndex].quantity++;
        //     item.gross_amount = getGrossAmount(arr[sIndex].quantity, item?.price);
        //     item.net_before_vat =
        //       item?.discount_type === '%'
        //         ? item?.discount === 0 || item?.discount_amount === 0
        //           ? item?.gross_amount
        //           : getFixedAmount(item.gross_amount - (item.gross_amount * item.discount) / 100)
        //         : getFixedAmount(item.gross_amount - item.discount_amount);
        //     item.vat_amount = getFixedAmount((item.net_before_vat * item.vat) / 100);
        //     item.net_amount = getFixedAmount(item.net_before_vat + item.vat_amount);
        //   } else {
        //     const price = newItem?.product_information?.items?.price || 0;
        //     const quantity = newItem?.product_information?.items?.quantity || 1;
        //     const gross_amount = getGrossAmount(price, quantity);
        //     const vat = newItem?.product_information?.items?.reference_information?.tax_information?.precentage || 0;
        //     const net_before_vat = fNumber(+gross_amount - +item?.discount_amount || 0);
        //     const vat_amount = getFixedAmount((+net_before_vat * +vat) / 100);
        //     const net_amount = fNumber(+net_before_vat + +vat_amount);
        //     arr.push({
        //       id: '',
        //       item_id: newItem?.id,
        //       product_id: newItem?.product_id,
        //       product_name: newItem?.product_information?.items?.reference_information?.product_name,
        //       code: newItem?.product_information?.items?.reference_information?.code,
        //       reference_id: newItem?.product_information?.items?.reference_id,
        //       reference_item_id: newItem?.product_information?.items?.id || '',
        //       reference_section: 'Request For Quotation',
        //       unit_of_measure_id: newItem?.product_information?.items?.unit_of_measure_infromation?.id,
        //       target_warehouse_id: newItem?.product_information?.items?.target_warehouse_information?.id,
        //       price,
        //       quantity,
        //       gross_amount,
        //       discount: newItem.discount || 0,
        //       discount_amount: newItem.discount_amount || 0,
        //       vat,
        //       discount_type: newItem.discount_type || '%',
        //       net_before_vat,
        //       vat_amount,
        //       tax_id: newItem?.product_information?.items?.reference_information?.tax_information?.id,
        //       net_amount,
        //       cost_center_id: '',
        //     });
        //   }
        // });
      } else if (payload?.check === 'ADD_NEW_PRODUCT') {
        const sIndex = arr.findIndex((item) => item.product_name === payload?.newValue?.product_name);
        if (sIndex > -1) {
          const existingItem = arr[sIndex];
          existingItem.quantity++;
          existingItem.gross_amount = getGrossAmount(existingItem.quantity, existingItem.price || 1);
          existingItem.net_before_vat =
            existingItem.discount_type === '%'
              ? existingItem.discount === 0 || existingItem.discount_amount === 0
                ? existingItem.gross_amount
                : getFixedAmount(existingItem.gross_amount - (existingItem.gross_amount * existingItem.discount) / 100)
              : getFixedAmount(existingItem.gross_amount - existingItem.discount_amount);
          existingItem.vat_amount = getFixedAmount((existingItem.net_before_vat * existingItem.vat) / 100);
          existingItem.net_amount = getFixedAmount(existingItem.net_before_vat + existingItem.vat_amount);
        } else {
          const newItem = payload?.newValue;
          const price = newItem?.price || 0;
          const quantity = newItem?.quantity || 1;
          const gross_amount = getGrossAmount(price, quantity);
          const discount_type = newItem?.discount_type || '%';
          const discount = newItem?.discount || 0;
          const discount_amount =
            discount_type === '%' ? (gross_amount * discount) / 100 : newItem?.discount_amount || 0;
          const net_before_vat = getFixedAmount(gross_amount - discount_amount);
          const vat = newItem?.tax_information?.precentage || 0;
          const vat_amount = getFixedAmount((net_before_vat * vat) / 100);
          const net_amount = getFixedAmount(net_before_vat + vat_amount);

          arr.push({
            id: newItem?.id || "",
            item_id: "",
            product_id:  "",
            product_name:  "",
            code: '-',
            reference_id: '',
            reference_item_id: '',
            reference_section: 'Product',
            unit_of_measure_id: "",
            target_warehouse_id: '',
            price,
            quantity,
            gross_amount,
            discount,
            discount_amount,
            vat,
            discount_type,
            net_before_vat,
            vat_amount,
            tax_id: "",
            net_amount,
            cost_center_id: '',
          });
        }
      }
      else if (payload?.check === 'TARGETWAREHOUSE') {
        item.target_warehouse_id = payload?.newValue;
      }
      else if (payload?.check === 'ITEMCODE') {
        item.product_id = payload?.newValue?.product_id;
        item.product_name = payload?.newValue?.product_name;
        item.item_code = payload?.newValue;
      }
      else if (payload?.check === 'UNITOFMEASURE') {
        item.unit_of_measure_id = payload?.newValue;
        item.price = payload?.newValue?.price;
      }
      // else if (payload?.check === 'ADD_NEW_PRODUCT') {
      //   const sIndex = arr.findIndex((item) => item.product_name === payload?.newValue?.product_name);
      //   if (sIndex > -1) {
      //     arr[sIndex].quantity++;
      //     item.gross_amount = getGrossAmount(arr[sIndex].quantity || 1, item?.price || 1);
      //     item.net_before_vat =
      //       item?.discount_type === '%'
      //         ? item?.discount === 0 || item?.discount_amount === 0
      //           ? item?.gross_amount
      //           : getFixedAmount(item?.gross_amount - (item?.gross_amount * item?.discount) / 100)
      //         : getFixedAmount(item?.gross_amount - item?.discount_amount);
      //     item.vat_amount = getFixedAmount((item?.net_before_vat * item?.vat) / 100);
      //     item.net_amount = getFixedAmount(item?.net_before_vat + item?.vat_amount);
      //   } else {
      //     arr.push({
      //       id: '',
      //       item_id: payload?.newValue?.id,
      //       product_id: payload?.newValue?.id,
      //       product_name: payload?.newValue?.product_name,
      //       code:payload?.newValue?.product_code || "-",
      //       reference_id: '',
      //       reference_item_id: '',
      //       reference_section: 'Product',
      //       unit_of_measure_id: payload?.newValue?.unit_type_information?.id,
      //       target_warehouse_id: '', //!discuss with Rizwan & Bagicha
      //       price: payload?.newValue?.price || 0,
      //       quantity: payload?.newValue?.quantity || 1,
      //       gross_amount: getGrossAmount(item?.price || 0, item?.quantity || 1),
      //       discount: payload?.newValue?.discount || 0,
      //       discount_amount: payload?.newValue?.discount_amount || 0,
      //       vat: payload?.newValue?.tax_information?.precentage || 0,
      //       discount_type: payload?.newValue?.discount_type || '%',
      //       net_before_vat: fNumber(item?.gross_amount - item?.discount_amount),
      //       vat_amount: getFixedAmount((item?.net_before_vat * item?.vat) / 100),
      //       tax_id: payload?.newValue?.tax_information?.id,
      //       net_amount: fNumber(item?.net_before_vat + item?.vat_amount),
      //       cost_center_id: '',
      //     });
      //   }
      // }
      state.productMaterialRequestQoutationVendor = arr;
    },
    RemoveItems: (state, { payload }) => {
      state.productMaterialRequestQoutationVendor = state.productMaterialRequestQoutationVendor.filter(
        (item) => item.item_id !== payload
      );
    },
    ClearItems: (state, payload) => {
      state.productMaterialRequestQoutationVendor = [];
    },
    handleVendorQoutationActivityLogs: (state, { payload }) => {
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
    ['vendorQoutation/GetAllVendorQoutationsList/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.vendorQoutationList = data;
      }
    },
    ['vendorQoutation/GetAllVendors/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.allVendors = data?.data;
      }
    },
    ['vendorQoutation/GetProductsVendorQuotation/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.productVendorQoutation = data;
      }
    },
    ['vendorQoutation/GetMaterialRequestVendorQuotation/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.materialRequestVendorQoutation = data;
      }
    },
    ['vendorQoutation/GetRequestForQoutationVendorQoutation/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.requestForQoutationVendorQoutation = data;
      }
    },
    ['vendorQoutation/AddSingleProductVendorQoutation/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.testing = data?.data;
      }
    },
    ['vendorQoutation/CreateVendorQoutation/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['vendorQoutation/DeleteVendorQoutation/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['vendorQoutation/ViewVendorQoutation/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.updatedItem = data?.data;

        state.ViewProductMaterialRequestQoutationVendor = [
          ...data?.data?.items.map((item) => ({
            id: item?.id || '',
            item_id: item?.id || '',
            product_id: item?.product_id || '',
            product_name: item?.product_information?.product_name || '-',
            reference_id: item?.reference_id || '',
            reference_item_id: item?.reference_item_id || '',
            reference_section: item?.reference_section || '',
            unit_of_measure_id: item?.unit_of_measure_infromation?.id,
            target_warehouse_id: item?.target_warehouse_information?.id || '',
            price: item?.price || 0,
            quantity: item.quantity || 1,
            gross_amount: item?.gross_amount || 0,
            discount: item?.discount || 0,
            discount_amount: item.discount_amount || 0,
            vat: item?.vat || 0,
            discount_type: item.discount_type || '%',
            net_before_vat: item.net_before_vat || 0,
            vat_amount: item?.vat_amount || 0,
            tax_id: item?.tax_id || 0,
            net_amount: item?.net_amount || 0,
            cost_center_id: '',
          })),
        ];
      }
    },
    ['vendorQoutation/UpdateVendorQoutation/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
  },
});

export const { handleVendorQoutationFilters, handleVendorQoutationActivityLogs, handleAddProductVendorQoutation, ClearItems, RemoveItems } =
  VendorQoutationSlice.actions;

export default VendorQoutationSlice.reducer;
