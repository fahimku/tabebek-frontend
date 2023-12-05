import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const ProductsSlice = createSlice({
  name: 'products',
  initialState: {
    productsList: [],
    singleProductObj: {},
    parentCategoriesList: [],
    categoriesList: [],
    subCategoriesList: [],
    unitTypeList: [],
    taxList: [],
    productVariantList: [],
  },
  reducers: {
    handleVariantTable: (state, { payload }) => {
      const arr = [...state.productVariantList];
      const { check } = payload;
      switch (check) {
        case '1':
          const newObj = {
            unit_of_id: null,
            number: null,
            of_unit_id: payload.unitType,
            unit_purchase_price: null,
            purchase_price_include_vat: false,
            unit_selling_price: null,
            selling_price_include_vat: false,
            barcode: '',
          };
          arr.push(newObj);
      }
    },
  },
  extraReducers: {
    ['products/GetProducts/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.productsList = data;
      }
    },
    ['products/AddProducts/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['products/UpdateProducts/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['products/GetSingleProduct/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleProductObj = data?.data;
      }
    },
    ['products/DeleteProduct/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['products/RestoreProduct/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['products/GetParentCategories/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.parentCategoriesList = data?.data;
      }
    },
    ['products/GetCategories/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.categoriesList = data?.data;
      }
    },
    ['products/GetSubCategories/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.subCategoriesList = data?.data;
      }
    },
    ['products/GetUnitTypesList/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.unitTypeList = data?.data;
      }
    },
    ['products/GetTaxes/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.taxList = data?.data;
      }
    },
  },
});

export const { handleVariantTable } = ProductsSlice.actions;

export default ProductsSlice.reducer;
