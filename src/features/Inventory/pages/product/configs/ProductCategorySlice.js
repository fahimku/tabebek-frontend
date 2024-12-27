import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const InventoryProductsSlice = createSlice({
  name: 'InventoryProducts',
  initialState: {
    inventoryCategories: [],
    inventoryUnitTypes: [],
    inventoryProducts: [],
    inventoryBusinessUnitTax: [],
    recipeProductList: [],
    accountsList: [],
    activityLogs: [],
    singleProduct: null,
    productFilter: {
      product_type: 'Product',
      search: '',
      status: '',
      type: 'Active',
      unit_type_id: '',
    },
  },
  reducers: {
    clearRecipeProductList: (state) => {
      state.recipeProductList = [];
    },
    handleFilter: (state, { payload }) => {
      state.productFilter[payload.check] = payload.value;
    },
    handleProductActivityLogs: (state, { payload }) => {
      const arr = [...state.activityLogs];
      if (payload?.check === 'addUpdate') {
        const addOrReplace = (arr, newObj) => [...arr.filter((o) => o.id !== newObj.id), { ...newObj }];
        state.activityLogs = addOrReplace(arr, payload);
      } else {
        state.activityLogs = [];
      }
    },
    clearFilter: (state) => {
      state.productFilter = {
        product_type: 'Product',
        search: '',
        status: '',
        type: 'Active',
        unit_type_id: '',
      };
    },
  },
  extraReducers: {
    ['inventory/productAccounts/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.accountsList = data?.data;
      }
    },
    ['inventory/addProduct/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['inventory/updateProduct/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },

    ['inventory/deleteProduct/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['inventory/productList/fulfilled']: (state, action) => {
      if (action.payload.status === 200) {
        state.inventoryProducts = action.payload.data.data;
      }
    },
    ['inventory/categoriesList/fulfilled']: (state, action) => {
      if (action.payload.status === 200) {
        state.inventoryCategories = action.payload.data.data;
      }
    },
    ['inventory/unitTypesList/fulfilled']: (state, action) => {
      if (action.payload.status === 200) {
        state.inventoryUnitTypes = action.payload.data.data;
      }
    },
    ['inventory/businessUnitTax/fulfilled']: (state, action) => {
      if (action.payload.status === 200) {
        state.inventoryBusinessUnitTax = action.payload.data.data;
      }
    },
    ['inventory/category/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.inventoryCategories = data?.data;
      }
    },
    ['inventory/viewProduct/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleProduct = data?.data;
      }
    },
    ['inventory/recipeProductList/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.recipeProductList = data?.data;
      }
    },
  },
});

export const { clearRecipeProductList, handleProductActivityLogs, clearFilter, handleFilter } =
  InventoryProductsSlice.actions;

export default InventoryProductsSlice.reducer;
