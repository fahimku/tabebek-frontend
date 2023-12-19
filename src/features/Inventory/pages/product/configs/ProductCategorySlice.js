import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const InventoryProductsSlice = createSlice({
  name: 'InventoryProducts',
  initialState: {
    inventoryCategories: [],
    inventoryUnitTypes: [],
    inventoryProducts: [],
    inventoryBusinessUnitTax: [],
    editSingleCategory: {},
  },
  reducers: {
    editSingleCategory: (state, { payload }) => {
      state.editSingleCategory = payload;
    },
  },
  extraReducers: {
    ['inventory/addCategory/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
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
    ['inventory/deleteCategory/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
  },
});

export const { editSingleCategory } = InventoryProductsSlice.actions;

export default InventoryProductsSlice.reducer;
