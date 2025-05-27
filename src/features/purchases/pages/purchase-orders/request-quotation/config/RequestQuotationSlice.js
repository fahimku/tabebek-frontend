import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
const RequestQuotationSlice = createSlice({
  name: 'requestquotation',
  initialState: {
    requestQuotationList: [],
    supliersList: [],
    suppliersAdded: [],
    productsList: [],
    productsMaterialAdded: [],
    materialList: [],
    activityLogs: [],
    addUpdateItem: [],
    singleRequestQuotation: null,
    filtersRequestQuotation: {
      business_unit_id: '',
      create_date: '',
      required_by: '',
      status: '',
      draft_number: '',
    },
  },
  reducers: {
    handleRequestQuotationFilters: (state, { payload }) => {
      if (payload?.check === 'CHANGE_VALUE') {
        state.filtersRequestQuotation[payload?.name] = payload?.value;
      } else if (payload?.check === 'REPLACE_OBJ') {
        state.filtersRequestQuotation = payload?.value;
      }
    },
    handleCreateRFQFromMR: (state, { payload }) => {
      state.singleRequestQuotation = payload;

      state.productsMaterialAdded = payload?.map((item) => ({
        ...item,
        product_id: item?.product_id,
        product_name: item.product_name,
        // product_name: 
          // item?.reference_section === 'Product'
          //   ? item.reference_information?.product_name
          //   : item?.reference_information?.items?.reference_information?.product_name,
        product_variation: item?.reference_information?.product_variation,
        type: "Product",
        // type: item?.reference_section,
        product_variation:
          item?.reference_section === 'Product'
            ? item.reference_information?.product_variation
            : item?.reference_information?.items?.reference_information?.product_variation,
      }));
    },
    handleAddSupplierItem: (state, { payload }) => {
      const existingItem = state.suppliersAdded.find((item) => item.id === payload.id);

      if (existingItem) {
        toast.warning('Vendor already selected. Please select a different Vendor.');
      } else {
        // Add the new item
        state.suppliersAdded = [...state.suppliersAdded, payload];
        state.errorMessage = null; // Clear any previous error message
      }
    },
    handleDeleteSupplierItem: (state, { payload }) => {
      // Find and remove the item from the suppliersAdded array
      state.suppliersAdded = state.suppliersAdded.filter((item) => item.id !== payload.id);
    },
    handleDeleteProductMaterialItem: (state, { payload }) => {
      state.productsMaterialAdded = state.productsMaterialAdded.filter((item) => item.id !== payload?.id);
    },
    handleClearAdded: (state, _) => {
      state.productsMaterialAdded = [];
      state.suppliersAdded = [];
    },
    handleRequestQuotationActivityLogs: (state, { payload }) => {
      const arr = [...state.activityLogs];
      if (payload?.check === 'addUpdate') {
        const addOrReplace = (arr, newObj) => [...arr.filter((o) => o.id !== newObj.id), { ...newObj }];
        state.activityLogs = addOrReplace(arr, payload);
      } else {
        state.activityLogs = [];
      }
    },
    handleAddQuantity: (state, { payload }) => {
      const arr = [...state.productsMaterialAdded];
      const existingIndex = arr.findIndex((item) => item?.id === payload?.value?.id);
      if (payload?.check === 'qty') {
        if (existingIndex !== -1) {
          arr[existingIndex].quantity = Number(payload?.qty);
          if (payload?.qty < 1) {
            arr[existingIndex].quantity = 1;
          }
        }
      } else if (payload?.check === 'price') {
        const newPrice = payload?.price;
        if (existingIndex !== -1) {
          arr[existingIndex].price = newPrice;
        }
      }
      state.productsMaterialAdded = arr;
    },
  },
  extraReducers: {
    ['requestQuotation/GetRequsetQuotation/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.requestQuotationList = data;
      }
    },
    ['requestQuotation/GetSupliersRequestQuotation/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.supliersList = data;
      }
    },
    ['requestQuotation/GetProductsRequstQuotation/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.productsList = data;
      }
    },
    ['requestQuotation/GetMaterialRequestRequstQuotation/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.materialList = data;
      }
    },
    ['requestQuotation/AddProductItemRequestQuotation/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200 && data?.data) {
        const existingItemIndex = state.productsMaterialAdded.findIndex(
          (item) => {
            return (item.product_name === data.data.product_name || item?.reference_information?.product_name === data.data?.product_name) && item.type === 'Product'
          }
        );

        if (existingItemIndex !== -1) {
          state.productsMaterialAdded[existingItemIndex].quantity =
            state.productsMaterialAdded[existingItemIndex].quantity + 1;
        } else {
          state.productsMaterialAdded = [
            ...state.productsMaterialAdded,
            {
              ...data.data,
              quantity: 1,
              type: 'Product',
              product_id: data?.data?.id,
              material_request_id: '',
              material_request_item_id: '',
              new_item_added: true,
            },
          ];
        }
      }
    },

    ['requestQuotation/AddProductMaterialRequestQuotation/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200 && Array.isArray(data?.data)) {
        data.data.forEach((newItem) => {
          // Find an existing item that matches both `id` and `type`
          const existingItemIndex = state.productsMaterialAdded.findIndex(
            (item) => {
              return (item.id === newItem?.id || item.material_request_item_id === newItem?.id) && item.type === 'Material Request Product'
            }
          );

          if (existingItemIndex !== -1) {
            // If the item exists, increment its quantity by 1
            state.productsMaterialAdded[existingItemIndex].quantity =
              +state.productsMaterialAdded[existingItemIndex].quantity + newItem?.quantity;
          } else {
            // If the item doesn't exist, add it with its existing quantity or default to 1
            state.productsMaterialAdded = [
              ...state.productsMaterialAdded,
              {
                ...newItem,
                quantity: newItem?.quantity || 1, // Default quantity is 1
                product_name: newItem?.product_name,
                type: 'Material Request Product', // Assign the type explicitly,
                new_item_added: true,
                reference_code: newItem?.code,
              },
            ];
          }
        });
      }
    },

    ['requestQuotation/CreateRequestquotation/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['requestQuotation/ViewSingleDraftRequestQuotation/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.singleRequestQuotation = data?.data;

        state.suppliersAdded = data?.data?.vendors?.map((vendor) => vendor.vendor_information) || [];
        
        state.productsMaterialAdded = data?.data?.items.map((item) => ({
          ...item,
          product_id: item?.product_id,
          product_name:
            item?.reference_section === 'Product'
              ? item.product_information?.product_name
              : item?.product_information?.items?.reference_information?.product_name,
          product_variation: item?.product_information?.product_variation,
          type: item?.reference_section,
          product_variation:
            item?.reference_section === 'Product'
              ? item.product_information?.product_variation
              : item?.product_information?.items?.reference_information?.product_variation,
        }));
      }
    },
    ['requestQuotation/UpdateRequestQuotation/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['requestQuotation/DeleteRequestQoutation/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
  },
});

export const {
  handleRequestQuotationFilters,
  handleAddSupplierItem,
  handleDeleteSupplierItem,
  handleDeleteProductMaterialItem,
  handleClearAdded,
  handleRequestQuotationActivityLogs,
  handleAddQuantity,
  handleCreateRFQFromMR,
} = RequestQuotationSlice.actions;

export default RequestQuotationSlice.reducer;
