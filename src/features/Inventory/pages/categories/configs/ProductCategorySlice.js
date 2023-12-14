import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const ProductCategorySlice = createSlice({
  name: 'ProductCategories',
  initialState: {
    categoriesList: [],
    parientCategoriesList: [],
    singleCategory: {},
  },
  reducers: {
    handleCategoryList: (state, { payload }) => {
      const { check, item } = payload;
      if (check === 'add') {
        state.categoriesList = [...state.categoriesList, item];
      } else if (check === 'update') {
        let arr = [...state.categoriesList];
        arr.forEach((value, index) => {
          if (value?.id === item?.id) {
            arr[index] = item;
          }
        });
        state.categoriesList = [...state.categoriesList, item];
      } else {
        var arr = state.categoriesList?.filter((item) => item?.id !== payload.id);
        state.categoriesList = arr === undefined ? [] : arr;
      }
    },
  },
  extraReducers: {
    ['ProductCategories/GetCategories/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.categoriesList = data?.data;
      }
    },
    ['ProductCategories/GetParientCategories/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.parientCategoriesList = data?.data;
      }
    },
    ['ProductCategories/AddCategory/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['ProductCategories/UpdateCategory/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['ProductCategories/DeleteCategory/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['ProductCategories/GetSingleCategory/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleCategory = data?.data;
      }
    },
  },
});

export const { handleCategoryList } = ProductCategorySlice.actions;

export default ProductCategorySlice.reducer;
