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
    activityLogs:[],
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
    handleAddSupplierItem: (state, { payload }) => {
      const existingItem = state.suppliersAdded.find((item) => item.id === payload.id);

      if (existingItem) {
        toast.warning('Item already selected. Please select a different item.');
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
    }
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
        const existingItemIndex = state.productsMaterialAdded.findIndex((item) => item.product_name === data.data.product_name);

        if (existingItemIndex !== -1) {
          state.productsMaterialAdded[existingItemIndex].quantity =
            (state.productsMaterialAdded[existingItemIndex].quantity + 1);
        } else {
          state.productsMaterialAdded = [...state.productsMaterialAdded, { ...data.data, quantity: 1 }];
        }
      }
    },

    ['requestQuotation/AddProductMaterialRequestQuotation/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200 && data?.data) {
        const existingItemIndex = state.productsMaterialAdded.findIndex(
          (item) => item.code === data.data.code
        );

        if (existingItemIndex !== -1) {
          state.productsMaterialAdded[existingItemIndex].quantity =
            state.productsMaterialAdded[existingItemIndex].quantity + 1;
        } else {
          state.productsMaterialAdded = [...state.productsMaterialAdded, { ...data.data, quantity: 1 }];
        }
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
          product_name: item.product_information?.product_name,
          product_variation: item?.product_information?.product_variation,
          
        }));
      }
    },
    ['requestQuotation/UpdateRequestQuotation/fulfilled']: (_, { payload: { data, status } }) => {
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
} = RequestQuotationSlice.actions; 

export default RequestQuotationSlice.reducer;
