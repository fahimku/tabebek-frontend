import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const ProductUnitTypeSlice = createSlice({
  name: 'ProductUnitTypes',
  initialState: {
    unitTypeList: [],
    singleUnitType: {},
  },
  reducers: {
    handleUnitTypeList: (state, { payload }) => {
      const { check, item } = payload;
      if (check === 'add') {
        state.unitTypeList = [...state.unitTypeList, item];
      } else if (check === 'update') {
        let arr = [...state.unitTypeList];
        arr.forEach((value, index) => {
          if (value?.id === item?.id) {
            arr[index] = item;
          }
        });
        state.unitTypeList = arr;
      } else{
        var arr = state.unitTypeList?.filter((item) => item?.id !== payload.id);
        state.unitTypeList = arr === undefined ? [] : arr;
      }
    },
    handleSingleUnitType: (state, { payload }) => {
      state.singleUnitType = payload;
    },
  },
  extraReducers: {
    ['ProductUnitTypes/GetUnitTypes/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.unitTypeList = data?.data;
      }
    },
    ['ProductUnitTypes/AddUnitTypes/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['ProductUnitTypes/UpdateUnitTypes/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['ProductUnitTypes/GetSingleUnitType/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleUnitType = data?.data;
      }
    },
    ['ProductUnitTypes/DeleteSingleUnitType/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
  },
});

export const { handleUnitTypeList, handleSingleUnitType } = ProductUnitTypeSlice.actions;

export default ProductUnitTypeSlice.reducer;
