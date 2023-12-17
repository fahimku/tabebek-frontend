import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const InventoryCategoriesSlice = createSlice({
  name: 'InventoryCategories',
  initialState: {
    inventoryCategories: [],
    inventoryParentCategoriesList: [],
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
    ['inventory/updateCategory/fulfilled']: (state, action) => {
      if (action.payload.status === 200) {
        toast.success(action.payload.data?.message);
        state.inventoryCategories = state?.inventoryCategories.map((val) =>
          val.id === action.meta.arg.id ? action.meta.arg : val
        );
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

export const { editSingleCategory } = InventoryCategoriesSlice.actions;

export default InventoryCategoriesSlice.reducer;
